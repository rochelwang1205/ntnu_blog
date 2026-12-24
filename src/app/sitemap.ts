import type { MetadataRoute } from 'next'
import { allPosts } from '@/lib/posts'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: allPosts[0]?.date },
    { url: `${SITE_URL}/about` },
    ...allPosts.map((post) => ({ url: `${SITE_URL}${post.url}`, lastModified: post.date })),
  ]
}
