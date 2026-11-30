import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, test } from 'vitest'
import type {
  BrandSummary, CollectionSummary, MenuProducts, Product, ProductListResponse, ProductSummary, SuggestionResponse,
} from '../shared/types/catalog'
import type { Banner, CampaignResponse, CampaignSummary } from '../shared/types/marketing'
import type { ContentPage, PostListResponse, PostResponse } from '../shared/types/content'
import { app } from './app'

const server = app.listen(0, '127.0.0.1')
await new Promise((resolve) => server.once('listening', resolve))
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`
afterAll(() => server.close())

async function get<T>(path: string): Promise<T> {
  const res = await fetch(base + path)
  assert.equal(res.status, 200, path)
  return (await res.json()) as T
}
const list = (query: string) => get<ProductListResponse>(`/products?limit=60&${query}`)

test('her ürün geçerli ve görselleri diskte var', async () => {
  const pages = await Promise.all([1, 2].map((page) => list(`page=${page}`)))
  const items = pages.flatMap((p) => p.items)
  assert.equal(items.length, pages[0]!.total)
  assert.ok(items.length >= 100, `${items.length} ürün`)
  for (const { handle } of items) {
    const p = await get<Product>(`/products/${handle}`)
    assert.ok(p.title && p.description && p.images.length && p.variants.length, handle)
    for (const image of p.images) {
      assert.ok(existsSync(join(import.meta.dirname, '../public', image.src)), image.src)
    }
    for (const v of p.variants) {
      assert.ok(Number.isInteger(v.price) && v.price > 0, `${handle} fiyat`)
      assert.equal(v.options.length, p.options.length, `${handle} seçenek`)
      v.options.forEach((value, i) => assert.ok(p.options[i]!.values.includes(value), `${handle} ${value}`))
    }
  }
})

test('koleksiyonlar dolu ve ürün sayıları tutarlı', async () => {
  for (const c of await get<CollectionSummary[]>('/collections')) {
    assert.ok(c.productCount > 0, c.handle)
    assert.equal((await list(`collection=${c.handle}`)).total, c.productCount, c.handle)
  }
})

test('menü her koleksiyondan en fazla 5 ürün verir', async () => {
  const menu = await get<MenuProducts>('/menu')
  for (const c of await get<CollectionSummary[]>('/collections')) {
    assert.equal(menu[c.handle]?.length, Math.min(5, c.productCount), c.handle)
  }
})

test('filtreler', async () => {
  const { facets } = await list('collection=planners')
  const color = facets.colors[0]!
  const byColor = await list(`collection=planners&color=${encodeURIComponent(color.value)}`)
  assert.equal(byColor.total, color.count)
  assert.ok(byColor.items.every((p) => p.colors.includes(color.value)))
  // Seçilen rengin yanında diğer renkler de sayılarıyla panelde kalır
  assert.deepEqual(byColor.facets.colors, facets.colors)

  const layout = facets.layouts.find((f) => f.value === 'Weekly')!
  assert.equal((await list('collection=planners&layout=Weekly')).total, layout.count)

  const brand = facets.brands.find((f) => f.value === 'quiet-hours-press')!
  const byBrand = await list('collection=planners&brand=quiet-hours-press')
  assert.equal(byBrand.total, brand.count)
  assert.ok(byBrand.items.every((p) => p.brand.name === 'Quiet Hours Press'))
  // Marka seçilince renk sayıları o markanın ürünlerine göre küçülür
  assert.ok(byBrand.facets.colors.length < facets.colors.length)

  const available = await list('available=1')
  assert.ok(available.total > 0 && available.items.every((p) => p.available))

  const priced = await list('minPrice=2000&maxPrice=3000')
  assert.ok(priced.total > 0 && priced.items.every((p) => p.price >= 2000 && p.price <= 3000))

  const monogram = await list('monogram=1')
  assert.ok(monogram.items.some((p) => p.handle === 'the-notebook'))
  assert.ok(!monogram.items.some((p) => p.handle === 'micron-pen'))
})

test('arama, sıralama ve sayfalama', async () => {
  assert.equal((await list('q=micron')).items[0]?.handle, 'micron-pen')
  assert.equal((await list('q=zzzz')).total, 0)
  // Başlığında "pen" geçenler, yalnızca açıklamasında geçenlerden önce gelir
  const hits = (await list('q=pen')).items.map((p) => /pen/i.test(p.title))
  assert.ok(hits[0] && hits.lastIndexOf(true) < (hits.includes(false) ? hits.indexOf(false) : Infinity))

  const prices = (await list('sort=price-asc')).items.map((p) => p.price)
  assert.deepEqual(prices, prices.toSorted((a, b) => a - b))

  const first = await get<ProductListResponse>('/products?limit=10&page=1')
  const second = await get<ProductListResponse>('/products?limit=10&page=2')
  assert.equal(first.pageCount, Math.ceil(first.total / 10))
  assert.ok(!second.items.some((p) => first.items.some((f) => f.id === p.id)))

  // Aralık dışındaki sayfa boş liste değil, son sayfadır
  const beyond = await get<ProductListResponse>('/products?limit=10&page=999')
  assert.equal(beyond.page, beyond.pageCount)
  assert.ok(beyond.items.length > 0)
  assert.equal((await get<ProductListResponse>('/products?q=zzzz&page=5')).page, 1)
})

test('favoriler için ürünler istenen sırayla gelir, olmayanlar atlanır', async () => {
  const { items } = await list('handles=the-notebook,yok,micron-pen')
  assert.deepEqual(items.map((p) => p.handle), ['the-notebook', 'micron-pen'])
})

test('markalar ve ürün sayıları tutarlı', async () => {
  const brands = await get<BrandSummary[]>('/brands')
  assert.ok(brands.length >= 8)
  for (const b of brands) {
    assert.ok(b.productCount > 0, b.handle)
    assert.equal((await list(`brand=${b.handle}`)).total, b.productCount, b.handle)
    assert.deepEqual(await get<BrandSummary>(`/brands/${b.handle}`), b)
  }
})

test('kampanyalar ve afiş', async () => {
  const campaigns = await get<CampaignSummary[]>('/campaigns')
  assert.ok(campaigns.length > 0 && !('productHandles' in campaigns[0]!))
  for (const { slug, image } of campaigns) {
    const campaign = await get<CampaignResponse>(`/campaigns/${slug}`)
    assert.ok(campaign.products.length > 0 && campaign.terms.length > 0, slug)
    assert.ok(existsSync(join(import.meta.dirname, '../public', image)), image)
  }
  const cheap = await get<CampaignResponse>('/campaigns/gifts-under-25')
  assert.ok(cheap.products.every((p) => p.price <= 2500 && p.available))

  const [banner] = await get<Banner[]>('/banners')
  assert.ok(banner?.title && banner.to)
})

test('arama önerileri ürün, koleksiyon ve marka verir', async () => {
  const { products, total, links } = await get<SuggestionResponse>('/suggestions?q=planner')
  assert.ok(products.length === 4 && total > 4)
  assert.deepEqual(links, [{ label: 'Planners', to: '/collections/planners' }])
  assert.deepEqual((await get<SuggestionResponse>('/suggestions?q=kestrel')).links, [{ label: 'Kestrel Pen Co.', to: '/brands/kestrel-pen-co' }])
  assert.deepEqual(await get('/suggestions'), { products: [], total: 0, links: [] })
})

test('geçersiz parametreler hata vermez', async () => {
  const { total } = await list('')
  assert.equal((await list('sort=hack&minPrice=abc&page=-5&color=')).total, total)
  assert.equal((await list('q=a&q=b')).total, total)
})

test('ilgili ürünler ürünün kendisini içermez', async () => {
  const related = await get<ProductSummary[]>('/products/the-notebook/related')
  assert.ok(related.length > 0 && !related.some((p) => p.handle === 'the-notebook'))
})

test('olmayan kayıtlar 404 döner', async () => {
  for (const path of ['/products/yok', '/products/yok/related', '/collections/yok', '/brands/yok', '/campaigns/yok', '/products?collection=yok', '/yok']) {
    assert.equal((await fetch(base + path)).status, 404, path)
  }
})

test('içerik sayfaları ve blog', async () => {
  assert.equal((await get<ContentPage>('/content/pages/faqs')).title, 'Appointed FAQs')
  for (const path of ['/content/pages/yok', '/posts/yok']) assert.equal((await fetch(base + path)).status, 404)

  const all = await get<PostListResponse>('/posts')
  const dates = all.items.map((p) => p.publishedAt)
  assert.deepEqual(dates, dates.toSorted().reverse())
  assert.ok(!('blocks' in all.items[0]!))

  const filtered = await get<PostListResponse>('/posts?category=Organization')
  assert.ok(filtered.items.length > 0 && filtered.items.every((p) => p.category === 'Organization'))
  assert.deepEqual(filtered.categories, all.categories)

  const post = await get<PostResponse>(`/posts/${all.items[0]!.slug}`)
  assert.equal(post.related.length, 3)
  assert.ok(post.related.every((p) => p.slug !== post.slug))
})

test('iletişim formu: geçerli mesaj saklanır, geçersiz olan reddedilir', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'appointed-'))
  process.env.MESSAGES_FILE = join(folder, 'messages.jsonl')
  const send = (body: string) =>
    fetch(`${base}/contact`, { method: 'POST', headers: { 'content-type': 'application/json' }, body })
  const valid = { name: 'Ada', email: 'ada@example.com', topic: 'Press', message: 'Hello there, a question.' }

  assert.equal((await send(JSON.stringify({ ...valid, admin: true }))).status, 201)
  assert.equal((await send(JSON.stringify({ ...valid, email: ['x'] }))).status, 422)
  assert.equal((await send('{bozuk')).status, 400)

  const lines = readFileSync(process.env.MESSAGES_FILE, 'utf8').trim().split('\n')
  assert.equal(lines.length, 1)
  assert.deepEqual(Object.keys(JSON.parse(lines[0]!)), ['name', 'email', 'topic', 'message', 'receivedAt'])
  rmSync(folder, { recursive: true })
})
