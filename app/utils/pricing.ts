import type { CartLine } from '#shared/types/cart'
import type { Cents } from '#shared/types/catalog'
import type { OrderTotals, ShippingMethodId } from '#shared/types/order'

export const FREE_SHIPPING_THRESHOLD: Cents = 7500
/** Demo oran; gerçek vergi adrese göre değişir */
const TAX_RATE = 0.06

/** Kod -> indirim oranı */
const DISCOUNTS: Record<string, number> = { WELCOME15: 0.15 }

export const SHIPPING_METHODS: { id: ShippingMethodId; label: string; note: string; price: Cents }[] = [
  { id: 'standard', label: 'Standard', note: '4–6 business days', price: 600 },
  { id: 'express', label: 'Express', note: '2 business days', price: 1800 },
]

/** Kodu tanınan biçimine çevirir, geçersizse null döner. */
export function normalizeDiscount(code: string): string | null {
  const normalized = code.trim().toUpperCase()
  return Object.hasOwn(DISCOUNTS, normalized) ? normalized : null
}

/** Dijital hediye kartı kargolanmaz */
export function needsShipping(lines: Pick<CartLine, 'handle'>[]): boolean {
  return lines.some((l) => l.handle !== 'gift-card')
}

export function shippingPrice(method: ShippingMethodId, subtotal: Cents, shippable = true): Cents {
  if (!shippable) return 0
  if (method === 'standard' && subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return SHIPPING_METHODS.find((m) => m.id === method)?.price ?? 0
}

export function calculateTotals(input: {
  subtotal: Cents
  discountCode: string | null
  shippingMethod: ShippingMethodId
  shippable: boolean
}): OrderTotals {
  const { subtotal } = input
  const discount = Math.round(subtotal * (DISCOUNTS[input.discountCode ?? ''] ?? 0))
  const shipping = shippingPrice(input.shippingMethod, subtotal, input.shippable)
  const tax = Math.round((subtotal - discount) * TAX_RATE)
  return { subtotal, discount, shipping, tax, total: subtotal - discount + shipping + tax }
}
