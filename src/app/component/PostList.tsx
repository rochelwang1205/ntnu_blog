import Link from 'next/link'
import type { Post } from '@/lib/posts'
import PostMeta from './PostMeta'

/** 依年份分組的文章列表。 */
export default function PostList({ posts, showCategory }: { posts: Post[]; showCategory?: boolean }) {
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))]
  return years.map((year) => (
    <section key={year} aria-label={`${year} 年`} className="grid gap-x-8 border-t border-line pt-6 pb-10 sm:grid-cols-[7rem_1fr]">
      <h2 className="mb-4 font-display text-4xl leading-none text-accent sm:sticky sm:top-24 sm:self-start">{year}</h2>
      <ol className="space-y-8">
        {posts
          .filter((post) => post.date.startsWith(year))
          .map((post) => (
            <li key={post.slug}>
              <PostMeta post={post} showCategory={showCategory} />
              <h3 className="mt-1 text-lg font-bold leading-snug">
                <Link href={post.url} className="transition-colors hover:text-accent">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{post.description}</p>
            </li>
          ))}
      </ol>
    </section>
  ))
}
