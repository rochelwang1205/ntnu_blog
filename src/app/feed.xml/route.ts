import { getCategory } from '@/lib/categories'
import { allPosts } from '@/lib/posts'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

const escape = (text: string) => text.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]!)

export function GET() {
  const items = allPosts.map(
    (post) => `<item>
<title>${escape(post.title)}</title>
<link>${SITE_URL}${post.url}</link>
<guid>${SITE_URL}${post.url}</guid>
<pubDate>${new Date(`${post.date}T00:00:00+08:00`).toUTCString()}</pubDate>
<category>${getCategory(post.category)!.name}</category>
<description>${escape(post.description)}</description>
</item>`,
  )
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${SITE_NAME}</title>
<link>${SITE_URL}</link>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
<description>${SITE_DESCRIPTION}</description>
<language>zh-TW</language>
${items.join('\n')}
</channel>
</rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
