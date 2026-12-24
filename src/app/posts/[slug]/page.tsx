import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { renderPost, type TocItem } from '@/lib/mdx'
import { allPosts, formatDate, getPost } from '@/lib/posts'

type Props = { params: Promise<{ slug: string }> }

// 建置時產生所有文章；不在清單裡的網址直接回 404
export const dynamicParams = false
export const generateStaticParams = () => allPosts.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const { title, description, date, url } = post
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description, url, publishedTime: date },
  }
}

function TocLinks({ toc, className }: { toc: TocItem[]; className: (item: TocItem) => string }) {
  return toc.map((item) => (
    <a key={item.id} href={`#${item.id}`} className={className(item)}>
      {item.text}
    </a>
  ))
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const { content, toc } = await renderPost(post.body)

  return (
    <div className="mx-auto max-w-2xl lg:max-w-5xl px-4 py-8 transition-colors duration-200">
      <div className="flex flex-col lg:flex-row lg:space-x-12">

        {/* 主體：內文與手機版置頂目錄 */}
        <article className="w-full min-w-0 lg:max-w-2xl flex-grow order-1">
          <div className="mb-8 text-center lg:text-left">
            <time dateTime={post.date} className="text-xs text-gray-500 dark:text-gray-400">
              {formatDate(post.date)}
            </time>
            <h1 className="mt-2 text-3xl font-black text-gray-900 dark:text-gray-100 tracking-tight [overflow-wrap:anywhere]">
              {post.title}
            </h1>
          </div>

          {toc.length > 0 && (
            <div className="block lg:hidden mb-8 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-900">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3">文章快速導覽</p>
              <nav aria-label="文章快速導覽" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <TocLinks
                  toc={toc}
                  className={({ level }) =>
                    `text-gray-600 dark:text-gray-400 hover:text-violet-600 transition-colors ${
                      level === 3 ? 'ps-3 text-xs' : 'text-sm font-medium'
                    }`
                  }
                />
              </nav>
            </div>
          )}

          <div className="prose prose-gray dark:prose-invert max-w-none
            prose-headings:scroll-mt-24 prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:border-gray-100 dark:prose-h2:border-gray-900 prose-h2:pb-2
            prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-2
            prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-6">
            {content}
          </div>
        </article>

        {/* 桌機版側欄目錄 */}
        {toc.length > 0 && (
          <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start max-h-[calc(100vh-8rem)] overflow-y-auto border-l border-gray-100 dark:border-gray-900 ps-4 order-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">文章目錄</p>
            <nav aria-label="文章目錄" className="space-y-2">
              <TocLinks
                toc={toc}
                className={({ level }) =>
                  `block transition-colors duration-150 text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 ${
                    level === 3 ? 'ps-4 text-xs' : 'text-sm font-medium'
                  }`
                }
              />
            </nav>
          </aside>
        )}
      </div>
    </div>
  )
}
