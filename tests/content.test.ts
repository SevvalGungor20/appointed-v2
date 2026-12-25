import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'vitest'
import type { ContentBlock, ContentPage, Post } from '../shared/types/content'
import { validateContact } from '../shared/utils/contact'
import brands from '../api/data/brands.json'
import campaigns from '../api/data/campaigns.json'
import banners from '../api/data/banners.json'
import collections from '../api/data/collections.json'
import pagesJson from '../api/data/pages.json'
import postsJson from '../api/data/posts.json'
import products from '../api/data/products.json'
import { ACCOUNT_NAV, FOOTER_NAV, GIFT_GUIDE, HELP_NAV, LEGAL_NAV, MAIN_NAV, UTILITY_NAV, WIDE_NAV, type NavItem } from '../app/utils/navigation'
import { PRINTABLES } from '../app/utils/printables'
import { NOTEBOOK_QUIZ, PLANNER_QUIZ, rankQuizResults } from '../app/utils/quiz'

const pages = pagesJson as ContentPage[]
const posts = postsJson as Post[]
const handles = new Set(products.map((p) => p.handle))
const collectionHandles = new Set(collections.map((c) => c.handle))

const routes = new Set([
  '/account', '/account/orders', '/account/addresses', '/account/reviews', '/account/register', '/wishlist',
  '/blog', '/brands', '/campaigns', '/planner-quiz', '/notebook-quiz', '/collections/all',
  ...pages.map((p) => p.path),
  ...posts.map((p) => `/blog/${p.slug}`),
  ...Object.keys(PRINTABLES).map((slug) => `/printables/${slug}`),
  ...[...handles].map((h) => `/products/${h}`),
  ...[...collectionHandles].map((h) => `/collections/${h}`),
  ...brands.map((b) => `/brands/${b.handle}`),
  ...campaigns.map((c) => `/campaigns/${c.slug}`),
])

/** Bir nesnenin içindeki bütün "to" ve "/images/" değerleri */
function collect(value: unknown, found = { links: new Set<string>(), images: new Set<string>() }) {
  if (typeof value === 'string' && value.startsWith('/images/')) found.images.add(value)
  else if (typeof value === 'object' && value !== null) {
    for (const [key, child] of Object.entries(value)) {
      if (key === 'to' && typeof child === 'string') found.links.add(child)
      else collect(child, found)
    }
  }
  return found
}

test('menü, footer ve içerikteki hiçbir bağlantı boşa gitmez', () => {
  const nav: NavItem[] = [GIFT_GUIDE, ...UTILITY_NAV, ...MAIN_NAV, ...WIDE_NAV, ...HELP_NAV, ...LEGAL_NAV, ...ACCOUNT_NAV, ...FOOTER_NAV.flatMap((c) => c.links)]
  for (const link of collect([nav, pages, posts, banners]).links) assert.ok(routes.has(link), link)
})

test('içerikteki görseller diskte, ürünler ve koleksiyonlar katalogda var', () => {
  const { images } = collect([pages, posts, banners, campaigns, PLANNER_QUIZ, NOTEBOOK_QUIZ])
  for (const image of images) assert.ok(existsSync(join(import.meta.dirname, '../public', image)), image)

  const blocks: ContentBlock[] = [...pages, ...posts].flatMap((p) => p.blocks)
  for (const block of blocks) {
    if (block.type === 'products') {
      assert.ok(block.collection || block.handles?.length, block.heading)
      if (block.collection) assert.ok(collectionHandles.has(block.collection), block.collection)
      for (const handle of block.handles ?? []) assert.ok(handles.has(handle), handle)
    }
    if (block.type === 'table') for (const row of block.rows) assert.equal(row.length, block.columns.length)
  }
})

test('sayfa ve yazı adresleri benzersiz', () => {
  assert.equal(new Set(pages.map((p) => p.path)).size, pages.length)
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length)
})

test('test önerileri: her cevap birleşimi üç gerçek ürün verir, her ürün önerilebilir', () => {
  for (const quiz of [PLANNER_QUIZ, NOTEBOOK_QUIZ]) {
    const combinations = quiz.questions.reduce<number[][]>(
      (all, q) => all.flatMap((answers) => q.options.map((_, i) => [...answers, i])), [[]],
    )
    const winners = new Set<string>()
    for (const answers of combinations) {
      const results = rankQuizResults(quiz, answers)
      assert.equal(results.length, 3, `${quiz.title} ${answers}`)
      for (const handle of results) assert.ok(handles.has(handle), handle)
      winners.add(results[0]!)
    }
    const all = new Set(quiz.questions.flatMap((q) => q.options.flatMap((o) => Object.keys(o.points))))
    assert.deepEqual([...all].filter((h) => !winners.has(h)), [], 'hiç birinci olamayan ürün')
  }
})

test('test sonucu cevaplara uyar', () => {
  assert.equal(rankQuizResults(PLANNER_QUIZ, [0, 0, 1, 1])[0], '2027-daily-planner')
  assert.equal(rankQuizResults(PLANNER_QUIZ, [2, 2, 0, 3])[0], '2027-monthly-planner')
  assert.equal(rankQuizResults(NOTEBOOK_QUIZ, [1, 1, 0])[0], 'hardcover-journal')
})

test('iletişim formu doğrulaması', () => {
  const valid = { name: 'Ada', email: 'ada@example.com', topic: 'Press', message: 'Hello there, a question.' }
  assert.deepEqual(validateContact(valid), {})
  assert.deepEqual(
    Object.keys(validateContact({ name: ' ', email: 'x', topic: 'Hack', message: 'short' })),
    ['name', 'email', 'topic', 'message'],
  )
})
