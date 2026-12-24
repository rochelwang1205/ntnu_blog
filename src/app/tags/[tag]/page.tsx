import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { allTags, postsWithTag } from '@/lib/posts'
import PageHeader from '../../component/PageHeader'
import PostList from '../../component/PostList'

type Props = { params: Promise<{ tag: string }> }

export const dynamicParams = false
export const generateStaticParams = () => allTags.map(({ name }) => ({ tag: name }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = decodeURIComponent((await params).tag)
  return { title: `標籤：${tag}`, alternates: { canonical: `/tags/${encodeURIComponent(tag)}` } }
}

export default async function TagPage({ params }: Props) {
  const tag = decodeURIComponent((await params).tag)
  const posts = postsWithTag(tag)
  if (posts.length === 0) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6">
      <PageHeader title={tag}>
        <p>有這個標籤的文章，共 {posts.length} 篇。</p>
      </PageHeader>
      <PostList posts={posts} />
    </div>
  )
}
