import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CATEGORIES, getCategory } from '@/lib/categories'
import { postsInCategory } from '@/lib/posts'
import PageHeader from '../../component/PageHeader'
import PostList from '../../component/PostList'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => CATEGORIES.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug)
  if (!category) return {}
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
  }
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug)
  if (!category) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6">
      <PageHeader title={category.name}>
        <p>{category.description}</p>
      </PageHeader>
      <PostList posts={postsInCategory(category.slug)} showCategory={false} />
    </div>
  )
}
