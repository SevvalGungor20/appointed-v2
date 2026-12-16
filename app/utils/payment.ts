export interface PaymentForm {
  cardName: string
  cardNumber: string
  expiry: string
  cvc: string
}

export type PaymentErrors = Partial<Record<keyof PaymentForm, string>>

/** Ödeme şirketlerinin herkese açık deneme kartı */
export const TEST_CARD = '4242 4242 4242 4242'

/** "42424242" -> "4242 4242" */
export function formatCardNumber(value: string): string {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}

/** "1228" -> "12/28" */
export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

/**
 * Demo ödeme formu. Kimse gerçek kartını girmesin diye yalnızca deneme kartı kabul edilir.
 * Kart bilgisi hiçbir yere kaydedilmez ve gönderilmez.
 */
export function validatePayment(form: PaymentForm, now = new Date()): PaymentErrors {
  const errors: PaymentErrors = {}
  if (!form.cardName.trim()) errors.cardName = 'Enter the name on the card'

  const digits = form.cardNumber.replace(/\D/g, '')
  if (!digits) errors.cardNumber = 'Enter the card number'
  else if (digits.length !== 16) errors.cardNumber = 'Card number must have 16 digits'
  else if (digits !== TEST_CARD.replaceAll(' ', '')) errors.cardNumber = `This is a demo. Use the test card ${TEST_CARD}`

  const [, month, year] = /^(\d{2})\/(\d{2})$/.exec(form.expiry) ?? []
  if (!month || !year || Number(month) < 1 || Number(month) > 12) errors.expiry = 'Use MM/YY'
  // Kart, yazan ayın son gününe kadar geçerlidir
  else if (new Date(2000 + Number(year), Number(month), 1) <= now) errors.expiry = 'This card has expired'

  if (!/^\d{3,4}$/.test(form.cvc)) errors.cvc = 'Enter the 3-digit code'
  return errors
}
