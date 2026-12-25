/**
 * Firebase servisini ve firestore.rules kurallarını yerel emülatörde dener.
 * "npm run test:firebase" ile çalışır; gerçek Firebase projesine dokunmaz.
 */
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { test } from 'vitest'
import { getApp } from 'firebase/app'
import { collection, deleteDoc, doc, getDoc, getDocs, getFirestore, setDoc } from 'firebase/firestore/lite'
import type { CartLine } from '../shared/types/cart'
import type { Address, Order } from '../shared/types/order'
import type { ReviewDraft } from '../shared/types/review'
import { createFirebaseBackend } from '../app/services/firebase'
import type { AccountUser } from '../app/services/backend'

const backend = createFirebaseBackend({ apiKey: '', authDomain: '', projectId: '', appId: '' }, true)
const db = getFirestore(getApp())
const denied = { code: 'permission-denied' }
const password = randomUUID()

const order = (number: string, createdAt: string, total = 4852): Order => ({
  number,
  createdAt,
  customer: {
    email: 'test@example.com', firstName: 'Test', lastName: 'User',
    address: '1 Main St', city: 'Washington', state: 'DC', zip: '20002',
  },
  shippingMethod: 'standard',
  lines: [{
    key: '1:', variantId: 1, handle: 'the-notebook', title: 'The Notebook', options: ['Oxford Blue'],
    monogram: '', image: '/a.webp', unitPrice: 4200, quantity: 1,
  }],
  totals: { subtotal: 4200, discount: 0, shipping: 400, tax: 252, total },
})

const cartLine: CartLine = {
  key: '1:', variantId: 1, handle: 'the-notebook', title: 'The Notebook', options: ['Oxford Blue'],
  monogram: '', image: '/a.svg', unitPrice: 2400, quantity: 2,
}
const address: Address = {
  id: 'ev', firstName: 'Ada', lastName: 'Test', address: '1 Main St', city: 'Washington', state: 'DC', zip: '20002',
}
/** Emülatör testler arasında açık kalabildiği için her çalıştırmada ayrı ürün kullanılır */
const reviewed = `urun-${randomUUID()}`
const review = (user: AccountUser, rating = 5): ReviewDraft => ({
  productHandle: reviewed, productTitle: 'Ürün', userId: user.uid, authorName: user.name, rating, text: 'Kâğıdı kalın ve düzgün.',
})

let ada: AccountUser

test('kayıt, çıkış ve giriş', async () => {
  const email = `${randomUUID()}@example.com`
  ada = await backend.signUp('Ada', email, password)
  assert.equal(ada.name, 'Ada')
  await assert.rejects(backend.signUp('Ada', email, password), { code: 'auth/email-already-in-use' })
  await backend.signOut()
  await assert.rejects(backend.signIn(email, 'yanlis-sifre'))
  assert.deepEqual(await backend.signIn(email, password), ada)
})

test('sahibi favorilerini ve siparişlerini yazıp okur', async () => {
  assert.deepEqual(await backend.loadWishlist(ada.uid), [])
  await backend.saveWishlist(ada.uid, ['the-notebook', 'micron-pen'])
  assert.deepEqual(await backend.loadWishlist(ada.uid), ['the-notebook', 'micron-pen'])

  const older = order('AP-1', '2026-12-01T10:00:00.000Z')
  const newer = order('AP-2', '2026-12-02T10:00:00.000Z')
  await backend.saveOrder(ada.uid, older)
  await backend.saveOrder(ada.uid, newer)
  assert.deepEqual(await backend.loadOrders(ada.uid), [newer, older])
  assert.deepEqual(await backend.loadOrder(ada.uid, 'AP-1'), older)
  assert.equal(await backend.loadOrder(ada.uid, 'AP-yok'), null)
})

test('sepet hesapta saklanır', async () => {
  assert.equal(await backend.loadCart(ada.uid), undefined)
  await backend.saveCart(ada.uid, [cartLine])
  assert.deepEqual(await backend.loadCart(ada.uid), [cartLine])
  await assert.rejects(setDoc(doc(db, 'carts', ada.uid), { lines: 'bozuk' }), denied)
})

test('adres defteri: ekleme, güncelleme, silme ve bozuk adres', async () => {
  await backend.saveAddress(ada.uid, address)
  await backend.saveAddress(ada.uid, { ...address, city: 'Arlington', state: 'VA' })
  assert.deepEqual(await backend.loadAddresses(ada.uid), [{ ...address, city: 'Arlington', state: 'VA' }])
  await assert.rejects(backend.saveAddress(ada.uid, { ...address, zip: 'abc' }), denied)
  await assert.rejects(backend.saveAddress(ada.uid, { ...address, firstName: '' }), denied)
  await backend.deleteAddress(ada.uid, address.id)
  assert.deepEqual(await backend.loadAddresses(ada.uid), [])
  await backend.saveAddress(ada.uid, address)
})

test('yorum: üye başına tek yorum, sınırlar kurallarda da denetlenir', async () => {
  await backend.saveReview(review(ada, 3))
  await backend.saveReview(review(ada, 5))
  const [saved, ...others] = await backend.loadProductReviews(reviewed)
  assert.equal(others.length, 0)
  assert.equal(saved?.rating, 5)
  assert.ok(Date.now() - Date.parse(saved.createdAt) < 60_000)
  assert.ok((await backend.loadUserReviews(ada.uid)).some((r) => r.id === saved.id))

  await assert.rejects(backend.saveReview(review(ada, 6)), denied)
  await assert.rejects(backend.saveReview({ ...review(ada), text: 'kısa' }), denied)
  await assert.rejects(backend.saveReview({ ...review(ada), userId: 'baskasi' }), denied)
})

test('görünen ad değişir', async () => {
  ada = await backend.updateName('Ada L.')
  assert.equal(ada.name, 'Ada L.')
})

test('sipariş sonradan değiştirilemez, silinemez, bozuk sipariş yazılamaz', async () => {
  await assert.rejects(backend.saveOrder(ada.uid, order('AP-1', '2026-12-01T10:00:00.000Z', 1)), denied)
  await assert.rejects(deleteDoc(doc(db, 'users', ada.uid, 'orders', 'AP-1')), denied)
  await assert.rejects(backend.saveOrder(ada.uid, { ...order('AP-3', '2026-12-03T10:00:00.000Z'), lines: [] }), denied)
  await assert.rejects(setDoc(doc(db, 'users', ada.uid), { wishlist: [], admin: true }), denied)
})

test('başka üye ve misafir bu verilere ulaşamaz', async () => {
  const eve = await backend.signUp('Eve', `${randomUUID()}@example.com`, password)
  await assert.rejects(backend.loadWishlist(ada.uid), denied)
  await assert.rejects(backend.loadOrders(ada.uid), denied)
  await assert.rejects(backend.saveWishlist(ada.uid, []), denied)
  await assert.rejects(backend.loadCart(ada.uid), denied)
  await assert.rejects(backend.saveCart(ada.uid, []), denied)
  await assert.rejects(backend.loadAddresses(ada.uid), denied)
  await assert.rejects(backend.deleteAddress(ada.uid, address.id), denied)

  // Yorumlar herkese açıktır ama yalnızca yazarı silebilir
  const [adasReview] = await backend.loadProductReviews(reviewed)
  await assert.rejects(backend.deleteReview(adasReview!.id), denied)
  await backend.saveReview(review(eve, 4))
  assert.equal((await backend.loadProductReviews(reviewed)).length, 2)
  await backend.deleteReview(`${reviewed}_${eve.uid}`)

  await backend.signOut()
  await assert.rejects(backend.loadOrders(ada.uid), denied)
  assert.equal((await backend.loadProductReviews(reviewed)).length, 1)
  await assert.rejects(backend.saveReview(review(ada)), denied)
})

test('bülten: misafir yazabilir, kimse okuyamaz', async () => {
  const email = `${randomUUID()}@example.com`
  await backend.subscribeNewsletter(` ${email.toUpperCase()} `)
  await backend.subscribeNewsletter(email)
  await assert.rejects(backend.subscribeNewsletter('gecersiz'), denied)
  await assert.rejects(getDoc(doc(db, 'newsletter', email)), denied)
  await assert.rejects(getDocs(collection(db, 'newsletter')), denied)
})
