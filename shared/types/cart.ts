import type { Cents } from './catalog'

export interface CartLine {
  /** Aynı varyant farklı monogramla ayrı satır olur: "variantId:MONOGRAM" */
  key: string
  variantId: number
  handle: string
  title: string
  /** Seçilen değerler, ör. ['Espresso', 'Lined'] */
  options: string[]
  /** Boşsa monogram istenmemiştir */
  monogram: string
  image: string
  unitPrice: Cents
  quantity: number
}
