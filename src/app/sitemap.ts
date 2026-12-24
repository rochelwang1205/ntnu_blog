import type { MetadataRoute } from 'next'
import { CATEGORIES } from '@/lib/categories'
import { allPosts, allTags, postsInCategory, postsWithTag } from '@/lib/posts'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = allPosts[0]?.date
  return [
    { url: SITE_URL, lastModified: latest },
    { url: `${SITE_URL}/posts`, lastModified: latest },
    { url: `${SITE_URL}/categories`, lastModified: latest },
    { url: `${SITE_URL}/about` },
    ...CATEGORIES.map(({ slug }) => ({
      url: `${SITE_URL}/categories/${slug}`,
      lastModified: postsInCategory(slug)[0]?.date,
    })),
    ...allTags.map(({ name }) => ({
      url: `${SITE_URL}/tags/${encodeURIComponent(name)}`,
      lastModified: postsWithTag(name)[0]?.date,
    })),
    ...allPosts.map((post) => ({ url: `${SITE_URL}${post.url}`, lastModified: post.date })),
  ]
}
