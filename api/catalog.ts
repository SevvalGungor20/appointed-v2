/** Katalog verisini okur, filtreler ve sıralar. HTTP'den habersizdir. */
import type {
  Brand,
  BrandSummary,
  CatalogFacets,
  Collection,
  CollectionSummary,
  Facet,
  MenuProducts,
  Product,
  ProductListResponse,
  ProductSort,
  ProductSummary,
  SuggestionResponse,
} from '../shared/types/catalog'
import { readData } from './data'

/** Dosyada markanın yalnızca kısa adı durur */
type StoredProduct = Omit<Product, 'brand'> & { brand: string }

const brands = readData<Brand[]>('brands.json')
const products: Product[] = readData<StoredProduct[]>('products.json').map((p) => {
  const brand = brands.find((b) => b.handle === p.brand)
  if (!brand) throw new Error(`${p.handle}: unknown brand ${p.brand}`)
  return { ...p, brand: { handle: brand.handle, name: brand.name } }
})
const collections = readData<Collection[]>('collections.json')
const productsByHandle = new Map(products.map((p) => [p.handle, p]))

export interface ProductQuery {
  collection?: string
  search?: string
  /** Yalnızca bu ürünler, verilen sırayla (favoriler) */
  handles?: string[]
  colors: string[]
  brands: string[]
  layouts: string[]
  monogram: boolean
  availableOnly: boolean
  minPrice?: number
  maxPrice?: number
  sort: ProductSort
  page: number
  limit: number
}

function optionValues(product: Product, name: string): string[] {
  return product.options.find((o) => o.name === name)?.values ?? []
}

/** Planlayıcı düzeni: ürün bilgilerindeki "Layout" satırı */
function layoutOf(product: Product): string[] {
  return product.details.filter((d) => d.label === 'Layout').map((d) => d.value)
}

export function toSummary(product: Product): ProductSummary {
  // Monogram ek hizmettir; sayılsaydı neredeyse her üründe "From" yazardı
  const prices = product.variants.filter((v) => !v.options.includes('Add Monogram')).map((v) => v.price)
  const price = Math.min(...prices)
  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    brand: product.brand,
    price,
    priceVaries: Math.max(...prices) > price,
    isNew: product.isNew,
    available: product.variants.some((v) => v.available),
    colors: optionValues(product, 'Color'),
    image: product.images[0]!,
    hoverImage: product.images[1] ?? null,
  }
}

const SORTERS: Record<Exclude<ProductSort, 'featured'>, (a: ProductSummary, b: ProductSummary) => number> = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'title-asc': (a, b) => a.title.localeCompare(b.title, 'en'),
  'title-desc': (a, b) => b.title.localeCompare(a.title, 'en'),
}

/**
 * Başlığında geçen ürünler önce gelir. Açıklamada yalnızca kelime başı aranır;
 * yoksa "pen" araması "open" geçen her ürünü de getirirdi.
 */
function searchProducts(list: Product[], search: string): Product[] {
  const words = search.toLowerCase().split(/\s+/)
  const inTitle = (p: Product, word: string) => p.title.toLowerCase().includes(word)
  const inDetails = (p: Product, word: string) =>
    ` ${[p.brand.name, p.description, ...optionValues(p, 'Color')].join(' ')}`.toLowerCase().includes(` ${word}`)
  const titleHits = (p: Product) => words.filter((w) => inTitle(p, w)).length

  return list
    .filter((p) => words.every((w) => inTitle(p, w) || inDetails(p, w)))
    .sort((a, b) => titleHits(b) - titleHits(a))
}

type FacetName = keyof CatalogFacets
const FACET_VALUES: Record<FacetName, (p: Product) => Pick<Facet, 'value' | 'label'>[]> = {
  colors: (p) => optionValues(p, 'Color').map((c) => ({ value: c, label: c })),
  brands: (p) => [{ value: p.brand.handle, label: p.brand.name }],
  layouts: (p) => layoutOf(p).map((l) => ({ value: l, label: l })),
}

/** Koleksiyon yoksa null döner. */
export function listProducts(query: ProductQuery): ProductListResponse | null {
  let matches = products
  if (query.collection) {
    const collection = findCollection(query.collection)
    if (!collection) return null
    matches = collection.productHandles.flatMap((h) => productsByHandle.get(h) ?? [])
  }

  if (query.handles) matches = query.handles.flatMap((h) => matches.find((p) => p.handle === h) ?? [])

  const { search } = query
  if (search) matches = searchProducts(matches, search)
  if (query.monogram) matches = matches.filter((p) => optionValues(p, 'Monogram').length > 0)

  const rows = matches
    .map((product) => ({ product, summary: toSummary(product) }))
    .filter(({ summary }) => !query.availableOnly || summary.available)
    .filter(({ summary }) => summary.price >= (query.minPrice ?? 0) && summary.price <= (query.maxPrice ?? Infinity))

  const passes = (product: Product, name: FacetName) =>
    !query[name].length || FACET_VALUES[name](product).some((f) => query[name].includes(f.value))

  /** Bir grubun sayıları kendi seçimi olmadan hesaplanır; yoksa seçilmeyen renkler panelden kaybolurdu */
  function facet(name: FacetName): Facet[] {
    const others = (['colors', 'brands', 'layouts'] as const).filter((other) => other !== name)
    const counts = new Map<string, Facet>()
    for (const { product } of rows) {
      if (!others.every((other) => passes(product, other))) continue
      for (const { value, label } of FACET_VALUES[name](product)) {
        counts.set(value, { value, label, count: (counts.get(value)?.count ?? 0) + 1 })
      }
    }
    return [...counts.values()].sort((a, b) => a.label.localeCompare(b.label, 'en'))
  }

  const items = rows
    .filter(({ product }) => passes(product, 'colors') && passes(product, 'brands') && passes(product, 'layouts'))
    .map(({ summary }) => summary)
  if (query.sort !== 'featured') items.sort(SORTERS[query.sort])

  const pageCount = Math.ceil(items.length / query.limit)
  // Adreste kalmış büyük sayfa numarası (ör. sonradan filtre eklenmiş bağlantı) boş liste değil son sayfayı verir
  const page = Math.min(query.page, Math.max(pageCount, 1))
  const start = (page - 1) * query.limit
  return {
    items: items.slice(start, start + query.limit),
    total: items.length,
    page,
    pageCount,
    facets: { colors: facet('colors'), brands: facet('brands'), layouts: facet('layouts') },
  }
}

/** Arama kutusu önerileri: ilk ürünler ve adı aramaya uyan koleksiyon ile markalar */
export function suggest(search: string, limit: number): SuggestionResponse {
  const matches = searchProducts(products, search)
  const text = search.toLowerCase()
  const named = (label: string) => label.toLowerCase().includes(text)
  return {
    products: matches.slice(0, limit).map(toSummary),
    total: matches.length,
    links: [
      ...collections.filter((c) => named(c.title)).map((c) => ({ label: c.title, to: `/collections/${c.handle}` })),
      ...brands.filter((b) => named(b.name)).map((b) => ({ label: b.name, to: `/brands/${b.handle}` })),
    ].slice(0, 4),
  }
}

export function listBrands(): BrandSummary[] {
  return brands.map((b) => ({ ...b, productCount: products.filter((p) => p.brand.handle === b.handle).length }))
}

export function getBrand(handle: string): BrandSummary | undefined {
  return listBrands().find((b) => b.handle === handle)
}

/** Verilen sırayla ürün kartları; olmayanlar atlanır */
export function summariesOf(handles: string[]): ProductSummary[] {
  return handles.flatMap((h) => productsByHandle.get(h) ?? []).map(toSummary)
}

export function findProduct(handle: string): Product | undefined {
  return productsByHandle.get(handle)
}

/** Aynı koleksiyonlardaki ürünler; ortak koleksiyonu çok olan önce gelir. */
export function relatedProducts(handle: string, limit: number): ProductSummary[] {
  const scores = new Map<string, number>()
  for (const { productHandles } of collections.filter((c) => c.productHandles.includes(handle))) {
    for (const other of productHandles) {
      if (other !== handle) scores.set(other, (scores.get(other) ?? 0) + 1)
    }
  }
  return [...scores]
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .flatMap(([h]) => productsByHandle.get(h) ?? [])
    .map(toSummary)
}

function toCollectionSummary({ productHandles, ...rest }: Collection): CollectionSummary {
  return { ...rest, productCount: productHandles.length }
}

export function listCollections(): CollectionSummary[] {
  return collections.map(toCollectionSummary)
}

/** Mega menü için her koleksiyonun ilk ürünleri */
export function menuProducts(limit: number): MenuProducts {
  return Object.fromEntries(
    collections.map((c) => [
      c.handle,
      c.productHandles.slice(0, limit).flatMap((h) => {
        const product = productsByHandle.get(h)
        return product ? [{ handle: h, title: product.title, image: product.images[0]! }] : []
      }),
    ]),
  )
}

/** Bütün ürünleri içeren sanal koleksiyon; koleksiyon listesinde görünmez */
const ALL_PRODUCTS: Collection = {
  handle: 'all',
  title: 'Shop All',
  description: 'Every planner, notebook, and desk essential in one place.',
  image: null,
  productHandles: products.map((p) => p.handle),
}

function findCollection(handle: string): Collection | undefined {
  if (handle === ALL_PRODUCTS.handle) return ALL_PRODUCTS
  return collections.find((c) => c.handle === handle)
}

export function getCollection(handle: string): CollectionSummary | undefined {
  const collection = findCollection(handle)
  return collection && toCollectionSummary(collection)
}
