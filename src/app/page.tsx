import Link from 'next/link'
import { CATEGORIES } from '@/lib/categories'
import { allPosts, formatDate, postsInCategory, terms } from '@/lib/posts'
import Band from './component/Band'
import PostMeta from './component/PostMeta'

const RECENT = 4

export default function Home() {
  const [latest, ...others] = allPosts

  return (
    <>
      <Band as="section">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20">
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl sm:leading-tight">
            在師大東亞所讀書、交換、練習寫作
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed">
            這裡收錄文獻摘要、學期回顧，還有在北京與京都交換的紀錄。
          </p>
        </div>
      </Band>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section aria-labelledby="latest" className="py-14 sm:py-20">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 id="latest" className="text-2xl font-black">最新文章</h2>
            <Link href="/posts" className="py-2 text-sm font-medium text-accent hover:underline">
              看全部 {allPosts.length} 篇
            </Link>
          </div>
          <div className="grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
            <article className="bg-wash p-6 sm:p-10">
              <PostMeta post={latest} />
              <h3 className="mt-4 text-2xl font-black leading-snug sm:text-3xl sm:leading-snug">
                <Link href={latest.url} className="transition-colors hover:text-accent">{latest.title}</Link>
              </h3>
              <p className="mt-4 leading-relaxed text-muted">{latest.description}</p>
            </article>
            <ol className="divide-y divide-line border-y border-line">
              {others.slice(0, RECENT).map((post) => (
                <li key={post.slug} className="py-4">
                  <PostMeta post={post} />
                  <h3 className="mt-1 font-bold leading-snug">
                    <Link href={post.url} className="transition-colors hover:text-accent">{post.title}</Link>
                  </h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="terms" className="border-t border-line py-14 sm:py-20">
          <h2 id="terms" className="text-2xl font-black">從入學到畢業</h2>
          <p className="mt-2 text-muted">每個學期和假期結束時寫的回顧，照時間讀下來就是整段碩士生活。</p>
          <ol className="mt-10 lg:grid lg:auto-cols-fr lg:grid-flow-col">
            {terms.map((post) => {
              const away = post.place !== '師大'
              return (
                <li
                  key={post.slug}
                  className="relative border-l border-line pb-6 pl-7 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-3 lg:pt-6"
                >
                  {/* 實心是在外地交換的學期 */}
                  <span aria-hidden="true" className="octagon absolute -left-2 top-1 h-4 w-4 bg-accent lg:-top-2 lg:left-0">
                    {!away && <span className="octagon absolute inset-[3px] bg-paper" />}
                  </span>
                  <Link href={post.url} className="group flex items-baseline gap-4 lg:block">
                    <span className="block w-24 font-display text-3xl leading-none transition-colors group-hover:text-accent">{post.term}</span>
                    <span className={`block w-20 text-sm lg:mt-2 lg:w-auto ${away ? 'font-bold' : 'text-muted'}`}>{post.place}</span>
                    <span className="sr-only">的回顧，</span>
                    <time dateTime={post.date} className="font-display text-base text-muted">{formatDate(post.date)}</time>
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>

        <section aria-labelledby="categories" className="border-t border-line py-14 sm:py-20">
          <h2 id="categories" className="mb-8 text-2xl font-black">依分類閱讀</h2>
          <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            {CATEGORIES.map(({ slug, name, description }) => {
              const posts = postsInCategory(slug)
              return (
                <section key={slug} aria-labelledby={`category-${slug}`}>
                  <h3 id={`category-${slug}`} className="text-xl font-bold">
                    <Link href={`/categories/${slug}`} className="transition-colors hover:text-accent">
                      {name} <span className="font-display text-2xl font-normal text-accent">{posts.length}</span>
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{description}</p>
                  <ul className="mt-4 divide-y divide-line border-t border-line">
                    {posts.slice(0, 3).map((post) => (
                      <li key={post.slug}>
                        <Link href={post.url} className="block py-3 leading-snug transition-colors hover:text-accent">{post.title}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </section>
      </div>
    </>
  )
}
