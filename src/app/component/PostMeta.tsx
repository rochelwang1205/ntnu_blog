import Link from 'next/link'
import { getCategory } from '@/lib/categories'
import { formatDate, type Post } from '@/lib/posts'

export default function PostMeta({ post, showCategory = true }: { post: Post; showCategory?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 text-sm text-muted">
      <time dateTime={post.date} className="font-display text-lg leading-none tracking-wide">
        {formatDate(post.date)}
      </time>
      {showCategory && (
        <Link href={`/categories/${post.category}`} className="text-accent hover:underline">
          {getCategory(post.category)!.name}
        </Link>
      )}
      <span>{post.minutes} 分鐘</span>
    </p>
  )
}
