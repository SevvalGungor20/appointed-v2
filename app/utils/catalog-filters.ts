import { PRODUCT_SORTS, type Cents, type ProductSort } from '#shared/types/catalog'

export interface CatalogFilters {
  colors: string[]
  brands: string[]
  layouts: string[]
  monogram: boolean
  available: boolean
  minPrice: Cents | null
  maxPrice: Cents | null
  sort: ProductSort
  page: number
}

export const EMPTY_FILTERS: CatalogFilters = {
  colors: [],
  brands: [],
  layouts: [],
  monogram: false,
  available: false,
  minPrice: null,
  maxPrice: null,
  sort: 'featured',
  page: 1,
}

export const SORT_LABELS: Record<ProductSort, string> = {
  'featured': 'Featured',
  'price-asc': 'Price, low to high',
  'price-desc': 'Price, high to low',
  'title-asc': 'Alphabetically, A–Z',
  'title-desc': 'Alphabetically, Z–A',
}

/** Sıralama ve sayfa numarası dışında seçili filtre sayısı */
export function countFilters(f: CatalogFilters): number {
  const hasPrice = f.minPrice !== null || f.maxPrice !== null
  return f.colors.length + f.brands.length + f.layouts.length + Number(f.monogram) + Number(f.available) + Number(hasPrice)
}

/** "Hepsini temizle": sıralama korunur */
export const NO_FILTERS: Partial<CatalogFilters> = {
  colors: [], brands: [], layouts: [], monogram: false, available: false, minPrice: null, maxPrice: null,
}

/** Adres çubuğundaki değerler elle değiştirilebilir; tanınmayanlar yok sayılır. */
export function parseFilters(query: Record<string, unknown>): CatalogFilters {
  const text = (name: string) => {
    const value = query[name]
    return typeof value === 'string' ? value : ''
  }
  const list = (name: string) => text(name).split(',').filter(Boolean)
  const integer = (name: string) => (/^\d{1,7}$/.test(text(name)) ? Number(text(name)) : null)

  return {
    colors: list('color'),
    brands: list('brand'),
    layouts: list('layout'),
    monogram: text('monogram') === '1',
    available: text('available') === '1',
    minPrice: integer('minPrice'),
    maxPrice: integer('maxPrice'),
    sort: PRODUCT_SORTS.find((s) => s === text('sort')) ?? 'featured',
    page: integer('page') || 1,
  }
}

/** Varsayılan değerler yazılmaz, adres kısa kalır. Express API de aynı parametre adlarını kullanır. */
export function filtersToQuery(filters: CatalogFilters): Record<string, string> {
  const query: Record<string, string> = {}
  if (filters.colors.length) query.color = filters.colors.join(',')
  if (filters.brands.length) query.brand = filters.brands.join(',')
  if (filters.layouts.length) query.layout = filters.layouts.join(',')
  if (filters.monogram) query.monogram = '1'
  if (filters.available) query.available = '1'
  if (filters.minPrice !== null) query.minPrice = String(filters.minPrice)
  if (filters.maxPrice !== null) query.maxPrice = String(filters.maxPrice)
  if (filters.sort !== 'featured') query.sort = filters.sort
  if (filters.page > 1) query.page = String(filters.page)
  return query
}

/** "24.50" -> 2450; boş veya geçersizse null */
export function dollarsToCents(value: string): Cents | null {
  const trimmed = value.trim()
  return /^\d{1,5}(\.\d{1,2})?$/.test(trimmed) ? Math.round(Number(trimmed) * 100) : null
}
