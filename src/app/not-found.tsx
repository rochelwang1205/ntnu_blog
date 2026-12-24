import type { Metadata } from 'next'
import Link from 'next/link'
import { allPosts } from '@/lib/posts'
import PageHeader from './component/PageHeader'

export const metadata: Metadata = { title: '找不到這個頁面' }

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
      <PageHeader title="找不到這個頁面">
        <p>
          網址可能打錯了，或文章已經移走。可以<Link href="/search" className="text-accent underline">搜尋文章</Link>，或從最近的幾篇開始。
        </p>
      </PageHeader>
      <ul className="divide-y divide-line border-y border-line">
        {allPosts.slice(0, 3).map((post) => (
          <li key={post.slug}>
            <Link href={post.url} className="block py-4 font-bold transition-colors hover:text-accent">{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
