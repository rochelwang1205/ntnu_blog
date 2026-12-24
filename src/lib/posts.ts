import fs from 'node:fs'
import path from 'node:path'
import { format, parseISO } from 'date-fns'
import matter from 'gray-matter'

const POSTS_DIR = path.join(process.cwd(), 'posts')

export type Post = {
  slug: string
  url: string
  title: string
  /** yyyy-MM-dd */
  date: string
  description: string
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

function readPost(file: string): Post {
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'))
  for (const field of ['title', 'date', 'description']) {
    if (!data[field]) throw new Error(`${file}: 缺少 ${field}`)
  }
  const slug = file.replace(/\.mdx$/, '')
  return {
    slug,
    url: `/posts/${slug}`,
    title: String(data.title),
    date: normalizeDate(data.date, file),
    description: String(data.description),
    body: content,
  }
}

/** 所有文章，新的在前。 */
export const allPosts: Post[] = fs
  .readdirSync(POSTS_DIR)
  .filter((file) => file.endsWith('.mdx'))
  .map(readPost)
  .sort((a, b) => b.date.localeCompare(a.date))

export const getPost = (slug: string) => allPosts.find((post) => post.slug === slug)

export const formatDate = (date: string) => format(parseISO(date), 'LLLL d, yyyy')
