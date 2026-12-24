import type { Metadata } from 'next'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/categories'
import { allTags, postsInCategory } from '@/lib/posts'
import PageHeader from '../component/PageHeader'
import Tags from '../component/Tags'

export const metadata: Metadata = { title: '分類', alternates: { canonical: '/categories' } }

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
      <PageHeader title="分類" />
      <ul className="divide-y divide-line border-y border-line">
        {CATEGORIES.map(({ slug, name, description }) => (
          <li key={slug}>
            <Link href={`/categories/${slug}`} className="group flex items-center gap-6 py-6">
              <span className="w-12 font-display text-5xl leading-none text-accent">{postsInCategory(slug).length}</span>
              <span>
                <span className="block text-xl font-bold transition-colors group-hover:text-accent">{name}</span>
                <span className="mt-1 block text-sm text-muted">{description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 mt-14 text-xl font-bold">標籤</h2>
      <Tags tags={allTags} />
    </div>
  )
}
