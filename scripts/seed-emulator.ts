/**
 * Yerel Firebase emülatörünü örnek veriyle doldurur: npm run dev:emulator çalışırken npm run seed:emulator
 * Bir test üyesi (adres, sepet, favori, iki sipariş) ve ürünlere yorum yazan üç üye oluşturur.
 * Yalnızca emülatöre bağlanır; buradaki hesaplar gerçek Firebase projesinde yoktur.
 */
import { createFirebaseBackend } from '../app/services/firebase'
import { calculateTotals } from '../app/utils/pricing'
import { findProduct } from '../api/catalog'
import type { CartLine } from '../shared/types/cart'
import type { CheckoutForm, Order } from '../shared/types/order'

const PASSWORD = 'demo-sifre-123'
const TEST_USER = { name: 'Deniz', email: 'test@example.com' }
const REVIEWERS = [
  { name: 'Mina', email: 'mina@example.com' },
  { name: 'Theo', email: 'theo@example.com' },
  { name: 'Iris', email: 'iris@example.com' },
]
/** Ürün -> yorumlar; sıradaki yorum sıradaki üyenindir */
const REVIEWS: Record<string, [rating: number, text: string][]> = {
  'the-notebook': [[5, 'The cover still looks new after three months in my bag.'], [4, 'Lovely paper. I wish it came with a pocket.'], [5, 'Lies flat, takes fountain pen ink well.']],
  'hardcover-journal': [[5, 'Exactly the right size for a nightstand.'], [4, 'Good weight, and the ribbon is a nice touch.']],
  '2027-year-task-planner': [[4, 'The task column finally replaced my sticky notes.'], [5, 'Second year in a row. The layout just works.']],
  'micron-pen': [[5, 'Fine line, no bleed, no drama.']],
  'everyday-fountain-pen': [[4, 'My first fountain pen. Easier than I expected.']],
}
const CUSTOMER: CheckoutForm = {
  email: TEST_USER.email, firstName: 'Deniz', lastName: 'Demo', address: '1 Example Street', city: 'Washington', state: 'DC', zip: '20002',
}

const backend = createFirebaseBackend({ apiKey: '', authDomain: '', projectId: '', appId: '' }, true)

/** Betik ikinci kez çalıştırılırsa hesap zaten vardır */
async function enter({ name, email }: { name: string; email: string }) {
  try {
    return await backend.signUp(name, email, PASSWORD)
  } catch {
    return backend.signIn(email, PASSWORD)
  }
}

function line(handle: string, quantity: number): CartLine {
  const product = findProduct(handle)
  const variant = product?.variants.find((v) => v.available)
  if (!product || !variant) throw new Error(`${handle} satışta değil`)
  return {
    key: `${variant.id}:`,
    variantId: variant.id,
    handle,
    title: product.title,
    options: variant.options.filter((value) => value !== 'None'),
    monogram: '',
    image: product.images[variant.imageIndex ?? 0]!.src,
    unitPrice: variant.price,
    quantity,
  }
}

function order(number: string, createdAt: string, lines: CartLine[]): Order {
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0)
  return {
    number, createdAt, customer: CUSTOMER, shippingMethod: 'standard', lines,
    totals: calculateTotals({ subtotal, discountCode: null, shippingMethod: 'standard', shippable: true }),
  }
}

for (const [i, person] of REVIEWERS.entries()) {
  const user = await enter(person)
  for (const [handle, reviews] of Object.entries(REVIEWS)) {
    const review = reviews[i]
    const product = findProduct(handle)
    if (!review || !product) continue
    const [rating, text] = review
    await backend.saveReview({ productHandle: handle, productTitle: product.title, userId: user.uid, authorName: user.name, rating, text })
  }
}

const user = await enter(TEST_USER)
const orders = [
  order('AP-DEMO1', '2026-12-02T10:00:00.000Z', [line('the-notebook', 2), line('micron-pen', 3)]),
  order('AP-DEMO2', '2026-12-18T15:30:00.000Z', [line('the-new-year-set', 1)]),
]
for (const o of orders) if (!(await backend.loadOrder(user.uid, o.number))) await backend.saveOrder(user.uid, o)
const { email: _email, ...address } = CUSTOMER
await backend.saveAddress(user.uid, { id: 'home', ...address })
await backend.saveWishlist(user.uid, ['hardcover-journal', 'linen-desk-tray'])
await backend.saveCart(user.uid, [line('fine-gel-pen', 2)])

console.log(`Örnek veri hazır. Test üyesi: ${TEST_USER.email}, şifre bu dosyada (PASSWORD).`)
process.exit(0)
