import assert from 'node:assert/strict'
import { beforeEach, test } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { Product, ProductVariant } from '../shared/types/catalog'
import { useCartStore } from '../app/stores/cart'
import { useUiStore } from '../app/stores/ui'
import { useWishlistStore } from '../app/stores/wishlist'
import { findVariant, initialSelection, optionGroups, unavailableValues } from '../app/utils/variants'

const image = (src: string) => ({ src, alt: '', width: 10, height: 10 })
const variant = (id: number, options: string[], price: number, available = true): ProductVariant => ({
  id, options, price, available, imageIndex: id === 2 ? 1 : 0,
})

const v1 = variant(1, ['Red', 'None'], 1010, false)
const v2 = variant(2, ['Blue', 'None'], 2020)
const v3 = variant(3, ['Blue', 'Add Monogram'], 3230)

const notebook: Product = {
  id: 1, handle: 'notebook', title: 'Notebook', brand: { handle: 'appointed', name: 'Appointed' }, description: '', details: [], isNew: false,
  options: [
    { name: 'Color', values: ['Red', 'Blue'] },
    { name: 'Monogram', values: ['None', 'Add Monogram'] },
  ],
  variants: [v1, v2, v3],
  images: [image('/a.webp'), image('/b.webp')],
}

beforeEach(() => setActivePinia(createPinia()))

test('sepet: aynı ürün birleşir, toplamlar doğru', () => {
  const cart = useCartStore()
  cart.add(notebook, v2)
  cart.add(notebook, v2, 2)
  assert.equal(cart.lines.length, 1)
  assert.equal(cart.count, 3)
  assert.equal(cart.subtotal, 6060)
  assert.equal(cart.freeShippingRemaining, 1440)
  assert.equal(cart.lines[0]?.image, '/b.webp')
  assert.deepEqual(cart.lines[0]?.options, ['Blue'])
  cart.add(notebook, v2)
  assert.equal(cart.freeShippingRemaining, 0)
})

test('sepet: farklı monogram ayrı satır olur', () => {
  const cart = useCartStore()
  cart.add(notebook, v3, 1, 'ABC')
  cart.add(notebook, v3, 1, 'XYZ')
  cart.add(notebook, v3, 1, 'ABC')
  assert.deepEqual(cart.lines.map((l) => [l.monogram, l.quantity]), [['ABC', 2], ['XYZ', 1]])
})

test('sepet: tükenmiş ürün eklenmez, adet 1-99 arasında kalır', () => {
  const cart = useCartStore()
  cart.add(notebook, v1)
  assert.equal(cart.count, 0)
  cart.add(notebook, v2, 500)
  assert.equal(cart.count, 99)
  cart.setQuantity('2:', 0)
  assert.equal(cart.count, 1)
  cart.remove('2:')
  assert.equal(cart.count, 0)
})

test('sepet: kayıttan yüklenirken bozuk satırlar atlanır', () => {
  const cart = useCartStore()
  cart.add(notebook, v2, 2)
  const saved: unknown = JSON.parse(JSON.stringify(cart.lines))
  assert.ok(Array.isArray(saved))
  cart.restore([...saved, { key: 'x' }, null, { ...saved[0], key: 'y', quantity: -3 }])
  assert.equal(cart.lines.length, 1)
  assert.equal(cart.count, 2)
  cart.restore('bozuk')
  assert.equal(cart.count, 0)
})

test('favoriler: ekle, çıkar, yükle', () => {
  const wishlist = useWishlistStore()
  assert.equal(wishlist.toggle('a'), true)
  assert.equal(wishlist.toggle('b'), true)
  assert.equal(wishlist.toggle('a'), false)
  assert.deepEqual(wishlist.handles, ['b'])
  wishlist.restore(['a', 'a', 5, 'c'])
  assert.deepEqual(wishlist.handles, ['a', 'c'])
})

test('arayüz: geç gelen kapanma yeni pencereyi kapatmaz', () => {
  const ui = useUiStore()
  ui.open('quick-add')
  ui.open('cart')
  ui.close('quick-add')
  assert.equal(ui.activePanel, 'cart')
  ui.close('cart')
  assert.equal(ui.activePanel, null)
})

test('varyant: başlangıç seçimi ve satın alınamayan değerler', () => {
  assert.deepEqual(initialSelection(notebook), ['Blue', 'None'])
  assert.equal(findVariant(notebook, ['Blue', 'Add Monogram'])?.id, 3)
  assert.equal(findVariant(notebook, ['Red', 'Add Monogram']), undefined)
  assert.deepEqual(unavailableValues(notebook, ['Blue', 'None'], 0), ['Red'])
  assert.deepEqual(unavailableValues(notebook, ['Blue', 'None'], 1), [])
})

test('seçenekler: sınırlı üretim renkler ayrı başlıkta toplanır', () => {
  assert.deepEqual(optionGroups({ name: 'Color', values: ['Red', 'Blue', 'Green'], limited: ['Blue'] }), [
    { title: 'Color', values: ['Red', 'Green'] },
    { title: 'Limited Edition Color', values: ['Blue'] },
  ])
  assert.deepEqual(optionGroups({ name: 'Interior', values: ['Lined'] }), [{ title: 'Interior', values: ['Lined'] }])
})
