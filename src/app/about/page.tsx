import type { Metadata } from 'next'
import PageHeader from '../component/PageHeader'

export const metadata: Metadata = { title: '關於', alternates: { canonical: '/about' } }

const milestones = [
  { date: '2026.06.07', text: '部落格告一段落!!👋🏻' },
  { date: '2024.03.01', text: 'Logo來了!!!' },
  { date: '2023.12.25', text: '部落格上線' },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
      <PageHeader title="關於" />
      <section>
        <h2 className="mb-3 text-xl font-bold">這個部落格內容...</h2>
        <p className="leading-loose">
          是紀錄在 NTNU 東亞學系研究所的寫作練習，可能包含文獻摘要、修課心得等等研究生的生活，或許還有會有些前端技術學習的筆記。同時懷抱著分享與「或許能夠幫助到某人也說不定」的心情，持續鍛鍊寫作。
        </p>
      </section>
      <section className="mt-12">
        <h2 className="mb-3 text-xl font-bold">專案里程碑😎</h2>
        <ol className="divide-y divide-line border-y border-line">
          {milestones.map(({ date, text }) => (
            <li key={date} className="flex items-baseline gap-6 py-3">
              <span className="w-24 shrink-0 font-display text-xl tracking-wide text-accent">{date}</span>
              {text}
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-12">
        <h2 className="mb-3 text-xl font-bold">使用...</h2>
        <p>Next.js、MDX、Tailwind、Vercel</p>
      </section>
    </div>
  )
}
