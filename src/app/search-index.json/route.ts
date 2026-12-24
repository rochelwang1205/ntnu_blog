import { getCategory } from '@/lib/categories'
import { allPosts, plainText } from '@/lib/posts'

export const dynamic = 'force-static'

export type SearchEntry = { url: string; title: string; date: string; category: string; tags: string[]; text: string }

/** 搜尋頁打開時才下載，一般讀者不用負擔。 */
export function GET() {
  return Response.json(
    allPosts.map(
      ({ url, title, date, category, tags, description, body }): SearchEntry => ({
        url, title, date, tags,
        category: getCategory(category)!.name,
        text: `${description} ${plainText(body)}`,
      }),
    ),
  )
}
