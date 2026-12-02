import type { Cents } from '#shared/types/catalog'

const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** 4200 -> "$42.00" */
export function formatMoney(cents: Cents): string {
  return formatter.format(cents / 100)
}
