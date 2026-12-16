import type { CheckoutForm } from '#shared/types/order'
import { validateAddress } from './address'
import { emailError } from './auth-forms'

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>

/** Ödemenin adres adımı: e-posta + adres */
export function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const email = emailError(form.email)
  return { ...(email ? { email } : {}), ...validateAddress(form) }
}

export type CheckoutStep = 'address' | 'shipping' | 'payment'

export const STEP_LABELS: Record<CheckoutStep, string> = {
  address: 'Address',
  shipping: 'Shipping',
  payment: 'Payment',
}

/** Yalnızca dijital ürün varsa kargo adımı atlanır. */
export function checkoutSteps(shippable: boolean): CheckoutStep[] {
  return shippable ? ['address', 'shipping', 'payment'] : ['address', 'payment']
}

/**
 * Adres çubuğunda istenen adım. Adres eksikse sonraki adımlar açılmaz: sayfa yenilenince
 * form boşaldığı için kullanıcı "?step=payment" adresinde de ilk adıma döner.
 */
export function resolveStep(requested: unknown, steps: CheckoutStep[], addressValid: boolean): CheckoutStep {
  const step = steps.find((s) => s === requested)
  return step && addressValid ? step : 'address'
}
