import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { renderPost } from '@/lib/mdx'
import { allPosts, getPost, postsInSeries, relatedPosts, type Post } from '@/lib/posts'
import { SITE_URL } from '@/lib/site'
import PostMeta from '../../component/PostMeta'
import Tags from '../../component/Tags'
import Toc from '../../component/Toc'

type Props = { params: Promise<{ slug: string }> }

// 建置時產生所有文章；不在清單裡的網址直接回 404
export const dynamicParams = false
export const generateStaticParams = () => allPosts.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const { title, description, date, url, tags } = post
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description, url, publishedTime: date, tags, images: '/images/og.jpg' },
  }
}

function Neighbor({ post, label, className = '' }: { post?: Post; label: string; className?: string }) {
  if (!post) return <span />
  return (
    <Link href={post.url} className={`group block py-5 ${className}`}>
      <span className="text-sm text-muted">{label}</span>
      <span className="mt-1 block font-bold [text-wrap:balance] leading-snug transition-colors group-hover:text-accent">{post.title}</span>
    </Link>
  )
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const { content, toc } = await renderPost(post.body)
  const index = allPosts.indexOf(post)
  const series = post.series ? postsInSeries(post.series) : []
  const related = relatedPosts(post)
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    description: post.description,
    url: SITE_URL + post.url,
    author: { '@type': 'Person', name: 'Rochelle Wang' },
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }}
      />
      <div className="lg:grid lg:grid-cols-[minmax(0,42rem)_15rem] lg:justify-center lg:gap-x-20">
        <article className="min-w-0">
          <header className="border-b border-line pb-8 pt-12 sm:pt-16">
            <PostMeta post={post} />
            <h1 className="mt-3 text-3xl font-black leading-snug [overflow-wrap:anywhere] sm:text-4xl sm:leading-snug">{post.title}</h1>
          </header>

          {toc.length > 0 && (
            <details className="border-b border-line py-4 lg:hidden">
              <summary className="cursor-pointer py-1 font-bold">文章目錄</summary>
              <div className="pt-3">
                <Toc toc={toc} label="文章快速導覽" />
              </div>
            </details>
          )}

          <div className="prose max-w-none pt-8 prose-headings:font-bold prose-h2:mb-4 prose-h2:mt-12 prose-h2:text-2xl prose-h3:mb-2 prose-h3:mt-8 prose-h3:text-xl">
            {content}
          </div>

          <footer className="mt-12">
            <Tags tags={post.tags.map((name) => ({ name }))} />

            {series.length > 1 && (
              <nav aria-label="系列文章" className="mt-10 bg-wash p-6">
                <h2 className="font-bold">系列：{post.series}</h2>
                <ol className="mt-3">
                  {series.map((item) => {
                    // 標題開頭和系列名稱相同，列出來時省略
                    const title = item.title.replace(post.series!, '')
                    return (
                      <li key={item.slug}>
                        {item === post ? (
                          <span aria-current="page" className="block py-2 font-bold text-accent">{title}（這一篇）</span>
                        ) : (
                          <Link href={item.url} className="block py-2 hover:text-accent">{title}</Link>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </nav>
            )}

            <nav aria-label="上一篇與下一篇" className="mt-10 grid border-y border-line sm:grid-cols-2 sm:gap-8">
              <Neighbor post={allPosts[index + 1]} label="上一篇" />
              <Neighbor post={allPosts[index - 1]} label="下一篇" className="border-t border-line sm:border-t-0 sm:text-right" />
            </nav>
          </footer>
        </article>

        {toc.length > 0 && (
          <aside className="sticky top-24 mt-16 hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto lg:block">
            <p className="mb-3 font-bold">文章目錄</p>
            <Toc toc={toc} label="文章目錄" />
          </aside>
        )}
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mx-auto mt-16 max-w-[62rem]">
          <h2 id="related" className="mb-6 text-xl font-black">相關文章</h2>
          <ul className="grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="border-t-2 border-accent pt-4">
                <PostMeta post={item} />
                <h3 className="mt-2 font-bold leading-snug">
                  <Link href={item.url} className="transition-colors hover:text-accent">{item.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
