export interface ContentLink {
  label: string
  to: string
}

export interface ContentCard {
  title: string
  text: string
  image?: string
  link?: ContentLink
}

export interface FaqGroup {
  title: string
  items: { question: string; answer: string; link?: ContentLink }[]
}

export interface StoreLocation {
  name: string
  city: string
  state: string
  kind: string
}

/**
 * İçerik sayfaları ve blog yazıları bu bloklardan kurulur. Yeni sayfa eklemek için
 * kod değil veri yazılır; blokları çizen tek yer ContentBlocks.vue'dur.
 */
export type ContentBlock =
  | { type: 'text'; heading?: string; paragraphs: string[]; link?: ContentLink }
  | { type: 'split'; heading: string; paragraphs: string[]; image: string; imageAlt: string; reverse?: boolean; link?: ContentLink }
  | { type: 'cards'; heading?: string; numbered?: boolean; items: ContentCard[] }
  | { type: 'faq'; groups: FaqGroup[] }
  | { type: 'table'; heading: string; columns: string[]; rows: string[][] }
  | { type: 'products'; heading: string; collection?: string; handles?: string[] }
  | { type: 'press' }
  | { type: 'contact' }
  | { type: 'stores'; items: StoreLocation[] }

export interface ContentPage {
  /** Sitedeki adresi: "/pages/faqs" */
  path: string
  title: string
  description: string
  eyebrow?: string
  intro?: string
  /** Verilirse başlık bu görselin üzerinde durur */
  image?: string
  blocks: ContentBlock[]
}

export interface PostSummary {
  slug: string
  title: string
  category: string
  excerpt: string
  image: string
  /** YYYY-AA-GG */
  publishedAt: string
}

export interface Post extends PostSummary {
  blocks: ContentBlock[]
}

export interface PostListResponse {
  items: PostSummary[]
  /** Bütün kategoriler, seçili kategoriden bağımsız */
  categories: string[]
}

export interface PostResponse extends Post {
  related: PostSummary[]
}
