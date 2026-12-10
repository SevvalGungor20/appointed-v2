import type { AddressForm } from '#shared/types/order'

export type AddressFormErrors = Partial<Record<keyof AddressForm, string>>

export const US_STATES = (
  'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA '
  + 'RI SC SD TN TX UT VT VA WA WV WI WY'
).split(' ')

const REQUIRED: Record<keyof AddressForm, string> = {
  firstName: 'Enter your first name',
  lastName: 'Enter your last name',
  address: 'Enter your address',
  city: 'Enter your city',
  state: 'Select a state',
  zip: 'Enter your ZIP code',
}

export const emptyAddress = (): AddressForm => ({ firstName: '', lastName: '', address: '', city: '', state: '', zip: '' })

/** Adres dışındaki alanları (kimlik, e-posta) ayıklar. */
export function pickAddress({ firstName, lastName, address, city, state, zip }: AddressForm): AddressForm {
  return { firstName, lastName, address, city, state, zip }
}

/** Alan adı -> hata mesajı. Hata yoksa boş nesne döner. Adres defteri ve ödeme ortak kullanır. */
export function validateAddress(form: AddressForm): AddressFormErrors {
  const errors: AddressFormErrors = {}
  for (const field of Object.keys(REQUIRED) as (keyof AddressForm)[]) {
    if (!form[field].trim()) errors[field] = REQUIRED[field]
    else if (form[field].length > 120) errors[field] = 'Use 120 characters or fewer'
  }
  if (!errors.state && !US_STATES.includes(form.state)) errors.state = REQUIRED.state
  if (!errors.zip && !/^\d{5}(-\d{4})?$/.test(form.zip.trim())) errors.zip = 'Enter a valid ZIP code, like 20002'
  return errors
}
