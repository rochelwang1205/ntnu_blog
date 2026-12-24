import type { Metadata } from 'next'
import { allPosts, allTags } from '@/lib/posts'
import PageHeader from '../component/PageHeader'
import PostList from '../component/PostList'
import Tags from '../component/Tags'

export const metadata: Metadata = { title: '所有文章', alternates: { canonical: '/posts' } }

export default function PostsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6">
      <PageHeader title="所有文章">
        <p>從 2023 年 10 月開始，一共 {allPosts.length} 篇。</p>
        <nav aria-label="標籤" className="mt-6 text-ink">
          <Tags tags={allTags} />
        </nav>
      </PageHeader>
      <PostList posts={allPosts} />
    </div>
  )
}
