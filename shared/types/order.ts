import type { CartLine } from './cart'
import type { Cents } from './catalog'

export type ShippingMethodId = 'standard' | 'express'

export interface OrderTotals {
  subtotal: Cents
  discount: Cents
  shipping: Cents
  tax: Cents
  total: Cents
}

export interface AddressForm {
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  zip: string
}

/** Üyenin adres defterindeki kayıt */
export interface Address extends AddressForm {
  id: string
}

export interface CheckoutForm extends AddressForm {
  email: string
}

export interface Order {
  number: string
  /** ISO 8601 */
  createdAt: string
  customer: CheckoutForm
  shippingMethod: ShippingMethodId
  lines: CartLine[]
  totals: OrderTotals
}
