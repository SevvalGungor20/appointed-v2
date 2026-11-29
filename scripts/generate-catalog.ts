/**
 * Kataloğu ve sitedeki bütün görselleri üretir: npm run generate:catalog
 * Kaynak: scripts/catalog (ürün tanımları) + scripts/art (çizimler). İnternete bağlanmaz.
 * Çıktı: api/data/{products,collections,brands,campaigns,banners}.json ve public/images
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { colorHex, hasColorHex } from '../app/utils/colors'
import type { Collection, ProductDetail, ProductImage, ProductOption, ProductVariant } from '../shared/types/catalog'
import type { Campaign } from '../shared/types/marketing'
import { drawScene, SCENES } from './art/scenes'
import { ART, DEFS, place, spread } from './art/shapes'
import { BANNERS, BRANDS, CAMPAIGNS, COLLECTIONS } from './catalog/lists'
import { MORE_PRODUCTS } from './catalog/more-products'
import { PRODUCTS } from './catalog/products'
import type { ProductSource } from './catalog/types'

const ROOT = join(import.meta.dirname, '..')
const PUBLIC = join(ROOT, 'public')
const MONOGRAM = 'Add Monogram'
const MONOGRAM_PRICE = 1200
const [WIDTH, HEIGHT] = [800, 1000]

const sources: ProductSource[] = [...PRODUCTS, ...MORE_PRODUCTS]

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function writeText(path: string, content: string) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}
const writeJson = (name: string, value: unknown) =>
  writeText(join(ROOT, 'api/data', `${name}.json`), `${JSON.stringify(value, null, 2)}\n`)

/** Metinden değişmeyen sayı üretir: ürün sırası değişse de sepetteki varyant numaraları geçerli kalır. */
function stableId(value: string): number {
  let hash = 2166136261
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0
  return hash
}

/** Zemin saydamdır: rengi gösterildiği yer verir, böylece galeride görselin kenarı belli olmaz */
const canvas = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">${DEFS}${body}</svg>`

/** Kapak + ikinci görünüm + diğer renkler. Birden çok renk varsa hepsinin bir arada durduğu görsel de eklenir. */
function drawProduct(p: ProductSource): { images: ProductImage[]; colorIndex: Map<string, number> } {
  const draw = (color: string) => ART[p.art]({ color, label: p.label })
  const wired = !['journal', 'softcover'].includes(p.art)
  const tones = p.colors?.map((name) => ({ name, hex: colorHex(name) })) ?? [{ name: '', hex: p.tone ?? '#3a3736' }]
  const first = tones[0]!

  const views: { alt: string; svg: string; color?: string }[] = tones.map(({ name, hex }) => ({
    alt: name ? `${p.title} in ${name}` : p.title,
    svg: canvas(place(WIDTH / 2, HEIGHT / 2, 0, 1.05, draw(hex))),
    color: name,
  }))
  views.splice(1, 0, p.page
    ? { alt: `${p.title}, open to show the pages`, svg: canvas(place(WIDTH / 2, HEIGHT / 2, -4, 1.08, spread(p.page, first.hex, wired))) }
    : { alt: `Close view of ${p.title}`, svg: canvas(place(WIDTH / 2 + 40, HEIGHT / 2 + 60, -16, 1.65, draw(first.hex))) })
  if (tones.length > 2) {
    const group = tones.slice(0, 5)
    const body = group.map(({ hex }, i) => {
      const offset = i - (group.length - 1) / 2
      return place(WIDTH / 2 + offset * 95, HEIGHT / 2 + offset * 50, offset * 5, 0.72, draw(hex))
    }).join('')
    views.push({ alt: `${p.title} color options side by side`, svg: canvas(body) })
  }

  const colorIndex = new Map<string, number>()
  const images = views.map(({ alt, svg, color }, i) => {
    const src = `/images/products/${p.handle}-${i + 1}.svg`
    writeText(join(PUBLIC, src), svg)
    if (color) colorIndex.set(color, i)
    return { src, alt, width: WIDTH, height: HEIGHT }
  })
  return { images, colorIndex }
}

function buildProduct(p: ProductSource) {
  const options: ProductOption[] = []
  if (p.colors) options.push({ name: 'Color', values: p.colors, limited: p.limited })
  if (p.interiors) options.push({ name: 'Interior', values: p.interiors })
  if (p.choice) options.push({ name: p.choice.name, values: Object.keys(p.choice.prices) })
  if (p.monogram) options.push({ name: 'Monogram', values: ['None', MONOGRAM] })

  const { images, colorIndex } = drawProduct(p)
  const combinations = options.reduce<string[][]>(
    (all, option) => all.flatMap((chosen) => option.values.map((value) => [...chosen, value])), [[]],
  )
  const variants: ProductVariant[] = combinations.map((chosen) => {
    const [color = '', second = ''] = chosen
    const choicePrice = chosen.map((value) => p.choice?.prices[value]).find((price) => price !== undefined)
    return {
      id: stableId(`${p.handle}|${chosen.join('|')}`),
      options: chosen,
      price: (choicePrice ?? p.price) + (chosen.includes(MONOGRAM) ? MONOGRAM_PRICE : 0),
      available: p.soldOut !== true && !p.soldOut?.some((s) => s === color || s === `${color}/${second}`),
      imageIndex: colorIndex.get(color) ?? null,
    }
  })
  const details: ProductDetail[] = Object.entries(p.details ?? {}).map(([label, value]) => ({ label, value }))
  return {
    id: stableId(p.handle),
    handle: p.handle,
    title: p.title,
    brand: p.brand,
    description: p.description,
    details,
    isNew: p.isNew ?? false,
    options,
    variants,
    images,
  }
}

// Yazım hatası sessizce boş koleksiyon ya da gri renk üretmesin
const handles = new Set(sources.map((p) => p.handle))
check(handles.size === sources.length, 'Aynı handle iki kez kullanılmış')
for (const p of sources) {
  check(BRANDS.some((b) => b.handle === p.brand), `${p.handle}: bilinmeyen marka ${p.brand}`)
  for (const handle of p.collections) check(COLLECTIONS.some((c) => c.handle === handle), `${p.handle}: bilinmeyen koleksiyon ${handle}`)
  for (const color of p.colors ?? []) check(hasColorHex(color), `${p.handle}: bilinmeyen renk ${color}`)
  for (const color of p.limited ?? []) check(p.colors?.includes(color), `${p.handle}: sınırlı renk ${color} renkler arasında yok`)
}

const products = sources.map(buildProduct)
// Kaldırılan ürünlerin eski çizimleri kalmasın. Yalnızca bu betiğin ürettiği SVG'lere dokunulur.
const productImages = join(PUBLIC, 'images/products')
const current = new Set(products.flatMap((p) => p.images.map((image) => basename(image.src))))
for (const file of readdirSync(productImages)) {
  if (file.endsWith('.svg') && !current.has(file)) rmSync(join(productImages, file))
}
const ids = products.flatMap((p) => [p.id, ...p.variants.map((v) => v.id)])
check(new Set(ids).size === ids.length, 'Kimlik çakışması')

const collections: Collection[] = COLLECTIONS.map((c) => {
  const inside = sources.filter((p) => p.collections.includes(c.handle)).map((p) => p.handle)
  const cover = products.find((p) => p.handle === inside[0])?.images[0]?.src ?? null
  return { ...c, image: cover, productHandles: inside }
})

const campaigns: Campaign[] = CAMPAIGNS.map(({ pick, ...campaign }) => {
  const productHandles = 'handles' in pick
    ? pick.handles
    : 'collection' in pick
      ? (collections.find((c) => c.handle === pick.collection)?.productHandles ?? [])
      : sources.filter((p) => p.price <= pick.maxPrice && p.soldOut !== true && p.handle !== 'gift-card').map((p) => p.handle)
  for (const handle of productHandles) check(handles.has(handle), `${campaign.slug}: bilinmeyen ürün ${handle}`)
  return { ...campaign, productHandles }
})

writeJson('products', products)
writeJson('collections', collections)
writeJson('brands', BRANDS)
writeJson('campaigns', campaigns)
writeJson('banners', BANNERS)
for (const [name, scene] of Object.entries(SCENES)) writeText(join(PUBLIC, 'images', `${name}.svg`), drawScene(scene))

console.log(`${products.length} ürün, ${BRANDS.length} marka, ${products.flatMap((p) => p.images).length} ürün görseli, ${Object.keys(SCENES).length} kompozisyon`)
