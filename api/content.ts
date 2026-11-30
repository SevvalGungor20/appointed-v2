/** İçerik sayfaları ve blog yazıları. HTTP'den habersizdir. */
import type { ContentPage, Post, PostListResponse, PostResponse, PostSummary } from '../shared/types/content'
import { readData } from './data'

const pages = new Map(readData<ContentPage[]>('pages.json').map((p) => [p.path, p]))
const posts = readData<Post[]>('posts.json').sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
const categories = [...new Set(posts.map((p) => p.category))].sort()

function toSummary({ blocks: _blocks, ...summary }: Post): PostSummary {
  return summary
}

export function findPage(path: string): ContentPage | undefined {
  return pages.get(path)
}

export function listPosts(category?: string): PostListResponse {
  const items = posts.filter((p) => !category || p.category === category).map(toSummary)
  return { items, categories }
}

/** Yazı + önerilen üç yazı: önce aynı kategoridekiler, sonra en yeniler */
export function findPost(slug: string): PostResponse | undefined {
  const post = posts.find((p) => p.slug === slug)
  if (!post) return undefined
  const others = posts.filter((p) => p !== post)
  const same = others.filter((p) => p.category === post.category)
  const related = [...new Set([...same, ...others])].slice(0, 3).map(toSummary)
  return { ...post, related }
}
