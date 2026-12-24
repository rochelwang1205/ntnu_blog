import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { CATEGORIES, getCategory, type CategorySlug } from './categories'

const POSTS_DIR = path.join(process.cwd(), 'posts')

export type Post = {
  slug: string
  url: string
  title: string
  /** yyyy-MM-dd */
  date: string
  description: string
  category: CategorySlug
  tags: string[]
  /** 同一系列的文章會互相連結 */
  series?: string
  /** 學期回顧才有，會出現在首頁的時間軸，例如 113-2 */
  term?: string
  place?: string
  /** 閱讀需要的分鐘數 */
  minutes: number
  body: string
}

/** 文章的日期有 2024-9-10 和 2024-09-10 兩種寫法，統一成 yyyy-MM-dd。 */
function normalizeDate(value: unknown, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(value))
  if (!match) throw new Error(`${file}: date 必須是 yyyy-MM-dd，目前是 ${value}`)
  const [, year, month, day] = match
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

/** 去掉 Markdown 和 HTML 記號，留下給搜尋和字數計算用的純文字。 */
export const plainText = (body: string) =>
  body
    .replace(/<[^>]+>|&\w+;/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~|]+|^\s*(?:#+|>|-)\s*/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** 中文每分鐘 400 字、英文每分鐘 200 個單字。 */
function readingMinutes(body: string): number {
  const text = plainText(body)
  const characters = text.match(/\p{Script=Han}/gu)?.length ?? 0
  const words = text.match(/[\p{Script=Latin}\d]+/gu)?.length ?? 0
  return Math.max(1, Math.round(characters / 400 + words / 200))
}

function readPost(file: string): Post {
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'))
  for (const field of ['title', 'date', 'description', 'category']) {
    if (!data[field]) throw new Error(`${file}: 缺少 ${field}`)
  }
  if (!getCategory(data.category)) {
    throw new Error(`${file}: category 必須是 ${CATEGORIES.map(({ slug }) => slug).join('、')}，目前是 ${data.category}`)
  }
  if (data.tags !== undefined && !Array.isArray(data.tags)) throw new Error(`${file}: tags 要寫成 [標籤, 標籤]`)
  const slug = file.replace(/\.mdx$/, '')
  return {
    slug,
    url: `/posts/${slug}`,
    title: String(data.title),
    date: normalizeDate(data.date, file),
    description: String(data.description),
    category: data.category,
    tags: (data.tags ?? []).map(String),
    series: data.series,
    term: data.term && String(data.term),
    place: data.place,
    minutes: readingMinutes(content),
    body: content,
  }
}

/** 所有文章，新的在前。 */
export const allPosts: Post[] = fs
  .readdirSync(POSTS_DIR)
  .filter((file) => file.endsWith('.mdx'))
  .map(readPost)
  .sort((a, b) => b.date.localeCompare(a.date))

/** 所有標籤和篇數，多的在前。 */
export const allTags: { name: string; count: number }[] = [...new Set(allPosts.flatMap((post) => post.tags))]
  .map((name) => ({ name, count: postsWithTag(name).length }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-TW'))

export const getPost = (slug: string) => allPosts.find((post) => post.slug === slug)

export const postsInCategory = (slug: string) => allPosts.filter((post) => post.category === slug)

export function postsWithTag(tag: string) {
  return allPosts.filter((post) => post.tags.includes(tag))
}

/** 首頁時間軸：每學期的回顧，從入學排到畢業。 */
export const terms = allPosts.filter((post) => post.term).reverse()

/** 系列文章，依發表順序。 */
export const postsInSeries = (series: string) => allPosts.filter((post) => post.series === series).reverse()

/** 共同標籤多的在前，其次是同分類；同系列的文章另外列出，這裡不重複。 */
export function relatedPosts(post: Post, limit = 3) {
  const score = (other: Post) =>
    other.tags.filter((tag) => post.tags.includes(tag)).length * 2 + Number(other.category === post.category)
  return allPosts
    .filter((other) => other !== post && !(post.series && other.series === post.series) && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}

export const formatDate = (date: string) => date.replaceAll('-', '.')
