import type { Product, ProductOption, ProductVariant } from '#shared/types/catalog'

export const MONOGRAM_VALUE = 'Add Monogram'

/** Başlangıç seçimi: stokta olan ilk varyant, hiçbiri yoksa ilk varyant */
export function initialSelection(product: Product): string[] {
  const variant = product.variants.find((v) => v.available) ?? product.variants[0]
  return [...(variant?.options ?? [])]
}

export function findVariant(product: Product, selection: string[]): ProductVariant | undefined {
  return product.variants.find((v) => v.options.every((value, i) => value === selection[i]))
}

/** Seçeneğin ekrandaki grupları: sınırlı üretim değerler kendi başlığını alır */
export function optionGroups({ name, values, limited = [] }: ProductOption): { title: string; values: string[] }[] {
  return [
    { title: name, values: values.filter((value) => !limited.includes(value)) },
    { title: `Limited Edition ${name}`, values: values.filter((value) => limited.includes(value)) },
  ].filter((group) => group.values.length > 0)
}

/** Diğer seçimler sabitken satın alınamayacak değerler (tükenmiş ya da hiç üretilmemiş) */
export function unavailableValues(product: Product, selection: string[], optionIndex: number): string[] {
  const values = product.options[optionIndex]?.values ?? []
  return values.filter((value) => !findVariant(product, selection.with(optionIndex, value))?.available)
}
