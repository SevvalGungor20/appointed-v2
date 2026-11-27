/** Fiyatlar kuruş (cent) cinsinden tam sayıdır: 0.1 + 0.2 gibi ondalık hataları önler. */
export type Cents = number

export interface ProductImage {
  src: string
  alt: string
  width: number
  height: number
}

/** Seçenek grubu, ör. { name: 'Color', values: ['Espresso', 'Oxford Blue'] } */
export interface ProductOption {
  name: string
  values: string[]
  /** `values` içinden sınırlı üretim olanlar */
  limited?: string[]
}

export interface ProductVariant {
  id: number
  /** Product.options ile aynı sırada seçilen değerler */
  options: string[]
  price: Cents
  available: boolean
  /** Product.images içindeki sıra, varyantın kendi görseli yoksa null */
  imageIndex: number | null
}

export interface ProductDetail {
  label: string
  value: string
}

/** Ürünün üzerinde taşıdığı marka bilgisi */
export interface BrandRef {
  handle: string
  name: string
}

export interface Brand extends BrandRef {
  description: string
}

export type BrandSummary = Brand & { productCount: number }

export interface Product {
  id: number
  handle: string
  title: string
  brand: BrandRef
  description: string
  details: ProductDetail[]
  isNew: boolean
  options: ProductOption[]
  variants: ProductVariant[]
  images: ProductImage[]
}

/** Kart ve listelerde kullanılan hafif ürün modeli */
export interface ProductSummary {
  id: number
  handle: string
  title: string
  brand: BrandRef
  price: Cents
  /** Monogram dışındaki seçimler fiyatı değiştiriyorsa true ("From $10") */
  priceVaries: boolean
  isNew: boolean
  available: boolean
  colors: string[]
  image: ProductImage
  hoverImage: ProductImage | null
}

export interface Collection {
  handle: string
  title: string
  description: string
  image: string | null
  productHandles: string[]
}

export type CollectionSummary = Omit<Collection, 'productHandles'> & { productCount: number }

/** Mega menü: koleksiyon handle'ı -> ilk birkaç ürün */
export type MenuProduct = Pick<ProductSummary, 'handle' | 'title' | 'image'>
export type MenuProducts = Record<string, MenuProduct[]>

export const PRODUCT_SORTS = ['featured', 'price-asc', 'price-desc', 'title-asc', 'title-desc'] as const
export type ProductSort = (typeof PRODUCT_SORTS)[number]

export interface Facet {
  value: string
  label: string
  count: number
}

/** Filtre panelindeki seçenekler. Her grubun sayıları, o grubun kendi seçimi uygulanmadan hesaplanır. */
export interface CatalogFacets {
  colors: Facet[]
  brands: Facet[]
  layouts: Facet[]
}

export interface ProductListResponse {
  items: ProductSummary[]
  total: number
  page: number
  pageCount: number
  facets: CatalogFacets
}

/** Arama kutusu yazıldıkça gösterilen öneriler */
export interface SuggestionResponse {
  products: ProductSummary[]
  /** Aramaya uyan bütün ürünlerin sayısı */
  total: number
  /** Adı aramaya uyan koleksiyon ve marka sayfaları */
  links: { label: string; to: string }[]
}
