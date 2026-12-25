import assert from 'node:assert/strict'
import { test } from 'vitest'
import type { CheckoutForm } from '../shared/types/order'
import { dollarsToCents, EMPTY_FILTERS, filtersToQuery, parseFilters, type CatalogFilters } from '../app/utils/catalog-filters'
import { validateCheckout } from '../app/utils/checkout'
import { calculateTotals, needsShipping, normalizeDiscount } from '../app/utils/pricing'

const totals = (subtotal: number, extra: Partial<Parameters<typeof calculateTotals>[0]> = {}) =>
  calculateTotals({ subtotal, discountCode: null, shippingMethod: 'standard', shippable: true, ...extra })

test('kargo 75 dolardan itibaren ücretsiz, express her zaman ücretli', () => {
  assert.equal(totals(7499).shipping, 600)
  assert.equal(totals(7500).shipping, 0)
  assert.equal(totals(7500, { shippingMethod: 'express' }).shipping, 1800)
})

test('hediye kartı tek başına kargolanmaz', () => {
  assert.equal(needsShipping([{ handle: 'gift-card' }]), false)
  assert.equal(needsShipping([{ handle: 'gift-card' }, { handle: 'micron-pen' }]), true)
  assert.equal(totals(2500, { shippable: false }).shipping, 0)
})

test('indirim, vergi ve toplam tutarlı', () => {
  assert.deepEqual(totals(4200, { discountCode: 'WELCOME15' }), {
    subtotal: 4200, discount: 630, shipping: 600, tax: 214, total: 4384,
  })
  assert.equal(normalizeDiscount(' welcome15 '), 'WELCOME15')
  assert.equal(normalizeDiscount('toString'), null)
})

test('filtreler adres çubuğuna yazılıp aynen geri okunur', () => {
  const filters: CatalogFilters = {
    colors: ['Oxford Blue', 'Matcha'], brands: ['kestrel-pen-co'], layouts: ['Weekly', 'Daily'], monogram: true, available: true,
    minPrice: 0, maxPrice: 3000, sort: 'price-asc', page: 2,
  }
  assert.deepEqual(parseFilters(filtersToQuery(filters)), filters)
  assert.deepEqual(filtersToQuery(EMPTY_FILTERS), {})
})

test('bozuk filtreler varsayılana döner', () => {
  assert.deepEqual(parseFilters({ sort: 'hack', page: '-1', minPrice: 'abc', color: ['a', 'b'] }), EMPTY_FILTERS)
  assert.equal(parseFilters({ page: '0' }).page, 1)
  assert.equal(dollarsToCents('19.99'), 1999)
  assert.equal(dollarsToCents('-5'), null)
  assert.equal(dollarsToCents(''), null)
})

test('ödeme formu doğrulaması', () => {
  const form: CheckoutForm = {
    email: 'test@example.com', firstName: 'Test', lastName: 'User',
    address: '1 Main St', city: 'Washington', state: 'DC', zip: '20002',
  }
  assert.deepEqual(validateCheckout(form), {})
  assert.deepEqual(Object.keys(validateCheckout({ ...form, email: 'x@y', zip: '123', city: '  ' })).sort(), ['city', 'email', 'zip'])
  assert.ok(validateCheckout({ ...form, state: 'XX' }).state)
})
