/** Express uygulaması: adresleri tanımlar, işi catalog.ts'e bırakır. */
import cors from 'cors'
import express, { type ErrorRequestHandler, type Request } from 'express'
import type { ApiError, ApiHealth } from '../shared/types/api'
import { PRODUCT_SORTS, type ProductSort } from '../shared/types/catalog'
import { validateContact } from '../shared/utils/contact'
import {
  findProduct,
  getBrand,
  getCollection,
  listBrands,
  listCollections,
  listProducts,
  menuProducts,
  relatedProducts,
  suggest,
  type ProductQuery,
} from './catalog'
import { findPage, findPost, listPosts } from './content'
import { banners, findCampaign, listCampaigns } from './marketing'
import { parseContact, saveMessage } from './messages'

export const app = express()

app.disable('x-powered-by')
app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000'] }))
app.use(express.json())

/** Adres çubuğundan gelen değerler güvenilmezdir: tekrarlanan veya boş parametre yok sayılır. */
function text(req: Request, name: string): string | undefined {
  const value = req.query[name]
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

/** "a,b" -> ['a', 'b'] */
const list = (req: Request, name: string) => text(req, name)?.split(',').filter(Boolean) ?? []

function integer(req: Request, name: string, min: number, max: number): number | undefined {
  const value = Number(text(req, name) ?? NaN)
  return Number.isInteger(value) ? Math.min(Math.max(value, min), max) : undefined
}

function isSort(value: string | undefined): value is ProductSort {
  return PRODUCT_SORTS.some((s) => s === value)
}

function parseProductQuery(req: Request): ProductQuery {
  const sort = text(req, 'sort')
  return {
    collection: text(req, 'collection'),
    search: text(req, 'q'),
    handles: text(req, 'handles')?.split(','),
    colors: list(req, 'color'),
    brands: list(req, 'brand'),
    layouts: list(req, 'layout'),
    monogram: text(req, 'monogram') === '1',
    availableOnly: text(req, 'available') === '1',
    minPrice: integer(req, 'minPrice', 0, 1_000_000),
    maxPrice: integer(req, 'maxPrice', 0, 1_000_000),
    sort: isSort(sort) ? sort : 'featured',
    page: integer(req, 'page', 1, 1000) ?? 1,
    limit: integer(req, 'limit', 1, 60) ?? 24,
  }
}

const notFound = (what: string): ApiError => ({ error: `${what} not found` })

app.get('/api/health', (_req, res) => {
  const body: ApiHealth = { ok: true, service: 'appointed-api' }
  res.json(body)
})

app.get('/api/products', (req, res) => {
  const result = listProducts(parseProductQuery(req))
  if (!result) return void res.status(404).json(notFound('Collection'))
  res.json(result)
})

app.get('/api/suggestions', (req, res) => {
  const search = text(req, 'q')
  res.json(search ? suggest(search, integer(req, 'limit', 1, 8) ?? 4) : { products: [], total: 0, links: [] })
})

app.get('/api/products/:handle', (req, res) => {
  const product = findProduct(req.params.handle)
  if (!product) return void res.status(404).json(notFound('Product'))
  res.json(product)
})

app.get('/api/products/:handle/related', (req, res) => {
  if (!findProduct(req.params.handle)) return void res.status(404).json(notFound('Product'))
  res.json(relatedProducts(req.params.handle, integer(req, 'limit', 1, 12) ?? 8))
})

app.get('/api/menu', (_req, res) => {
  res.json(menuProducts(5))
})

app.get('/api/collections', (_req, res) => {
  res.json(listCollections())
})

app.get('/api/collections/:handle', (req, res) => {
  const collection = getCollection(req.params.handle)
  if (!collection) return void res.status(404).json(notFound('Collection'))
  res.json(collection)
})

app.get('/api/brands', (_req, res) => {
  res.json(listBrands())
})

app.get('/api/brands/:handle', (req, res) => {
  const brand = getBrand(req.params.handle)
  if (!brand) return void res.status(404).json(notFound('Brand'))
  res.json(brand)
})

app.get('/api/campaigns', (_req, res) => {
  res.json(listCampaigns())
})

app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = findCampaign(req.params.slug)
  if (!campaign) return void res.status(404).json(notFound('Campaign'))
  res.json(campaign)
})

app.get('/api/banners', (_req, res) => {
  res.json(banners)
})

app.get('/api/content/:section/:slug', (req, res) => {
  const page = findPage(`/${req.params.section}/${req.params.slug}`)
  if (!page) return void res.status(404).json(notFound('Page'))
  res.json(page)
})

app.get('/api/posts', (req, res) => {
  res.json(listPosts(text(req, 'category')))
})

app.get('/api/posts/:slug', (req, res) => {
  const post = findPost(req.params.slug)
  if (!post) return void res.status(404).json(notFound('Post'))
  res.json(post)
})

app.post('/api/contact', async (req, res) => {
  const form = parseContact(req.body)
  const errors = validateContact(form)
  if (Object.keys(errors).length) return void res.status(422).json({ error: 'Invalid form', errors })
  await saveMessage(form)
  res.status(201).json({ ok: true })
})

app.use((_req, res) => {
  res.status(404).json(notFound('Route'))
})

const onError: ErrorRequestHandler = (error, _req, res, _next) => {
  // Bozuk veya fazla büyük JSON istemcinin hatasıdır
  const status: unknown = error?.status
  if (typeof status === 'number' && status >= 400 && status < 500) {
    const body: ApiError = { error: 'Invalid request' }
    return void res.status(status).json(body)
  }
  console.error(error)
  const body: ApiError = { error: 'Internal server error' }
  res.status(500).json(body)
}
app.use(onError)
