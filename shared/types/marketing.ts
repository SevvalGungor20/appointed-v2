import type { ProductSummary } from './catalog'

export interface Campaign {
  slug: string
  title: string
  eyebrow: string
  text: string
  image: string
  /** Sepette girilecek kod; kod gerektirmeyen kampanyada null */
  code: string | null
  terms: string[]
  productHandles: string[]
}

export type CampaignSummary = Omit<Campaign, 'productHandles' | 'terms'>

export interface CampaignResponse extends CampaignSummary {
  terms: string[]
  products: ProductSummary[]
}

/** Ana sayfanın büyük görselli alanı. İlk kayıt gösterilir. */
export interface Banner {
  eyebrow: string
  title: string
  text: string
  cta: string
  to: string
  imageDesktop: string
  imageMobile: string
}
