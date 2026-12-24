import assert from 'node:assert/strict'
import { test } from 'vitest'
import type { CheckoutForm } from '../shared/types/order'
import { emptyAddress, validateAddress } from '../app/utils/address'
import { validateLogin, validateRegister, validateReset } from '../app/utils/auth-forms'
import { checkoutSteps, resolveStep } from '../app/utils/checkout'
import { formatCardNumber, formatExpiry, TEST_CARD, validatePayment } from '../app/utils/payment'
import { averageRating, validateReview } from '../app/utils/reviews'

const address = { firstName: 'Ada', lastName: 'Test', address: '1 Main St', city: 'Washington', state: 'DC', zip: '20002' }

test('giriş ve şifre sıfırlama formu', () => {
  assert.deepEqual(validateLogin({ email: 'ada@example.com', password: 'x' }), {})
  assert.deepEqual(Object.keys(validateLogin({ email: 'ada@', password: '' })), ['email', 'password'])
  assert.deepEqual(validateReset({ email: ' ' }), { email: 'Enter your email' })
})

test('kayıt formu', () => {
  const valid = { name: 'Ada', email: 'ada@example.com', password: 'uzun-sifre', confirm: 'uzun-sifre' }
  assert.deepEqual(validateRegister(valid), {})
  assert.deepEqual(Object.keys(validateRegister({ name: ' ', email: 'x', password: 'kisa', confirm: '' })), ['name', 'email', 'password', 'confirm'])
  assert.match(validateRegister({ ...valid, confirm: 'baska' }).confirm ?? '', /do not match/)
  assert.ok(validateRegister({ ...valid, name: 'a'.repeat(61) }).name)
})

test('adres formu', () => {
  assert.deepEqual(validateAddress(address), {})
  assert.deepEqual(validateAddress({ ...address, zip: '20002-1234' }), {})
  assert.equal(Object.keys(validateAddress(emptyAddress())).length, 6)
  assert.deepEqual(Object.keys(validateAddress({ ...address, state: 'XX', zip: '2000' })), ['state', 'zip'])
  assert.ok(validateAddress({ ...address, address: 'a'.repeat(121) }).address)
})

test('ödeme formu yalnızca deneme kartını kabul eder', () => {
  const now = new Date(2026, 11, 25)
  const valid = { cardName: 'Ada', cardNumber: TEST_CARD, expiry: '12/26', cvc: '123' }
  assert.deepEqual(validatePayment(valid, now), {})
  assert.match(validatePayment({ ...valid, cardNumber: '4111 1111 1111 1111' }, now).cardNumber ?? '', /demo/)
  assert.match(validatePayment({ ...valid, expiry: '11/26' }, now).expiry ?? '', /expired/)
  assert.ok(validatePayment({ ...valid, expiry: '13/27' }, now).expiry)
  assert.deepEqual(Object.keys(validatePayment({ cardName: '', cardNumber: '', expiry: '', cvc: '1' }, now)), ['cardName', 'cardNumber', 'expiry', 'cvc'])
})

test('kart alanları yazarken biçimlenir', () => {
  assert.equal(formatCardNumber('4242-4242x42'), '4242 4242 42')
  assert.equal(formatCardNumber('42424242424242429999'), TEST_CARD)
  assert.equal(formatExpiry('1'), '1')
  assert.equal(formatExpiry('1228'), '12/28')
  assert.equal(formatExpiry('12/'), '12')
})

test('ödeme adımları: adres eksikken ileriki adım açılmaz', () => {
  const steps = checkoutSteps(true)
  assert.deepEqual(steps, ['address', 'shipping', 'payment'])
  assert.deepEqual(checkoutSteps(false), ['address', 'payment'])
  assert.equal(resolveStep('payment', steps, true), 'payment')
  assert.equal(resolveStep('payment', steps, false), 'address')
  assert.equal(resolveStep('hack', steps, true), 'address')
  assert.equal(resolveStep('shipping', checkoutSteps(false), true), 'address')
})

test('yorum formu ve ortalama', () => {
  assert.deepEqual(validateReview({ rating: 5, text: 'Kâğıdı çok güzel.' }), {})
  assert.deepEqual(Object.keys(validateReview({ rating: 0, text: '  kısa    ' })), ['rating', 'text'])
  assert.ok(validateReview({ rating: 4.5, text: 'Kâğıdı çok güzel.' }).rating)
  assert.equal(averageRating([]), 0)
  assert.equal(averageRating([{ rating: 5 }, { rating: 4 }]), 4.5)
})

test('adres alanları ödeme formuyla uyumlu', () => {
  const form: CheckoutForm = { email: 'ada@example.com', ...address }
  assert.deepEqual(validateAddress(form), {})
})
