'use client'

import { useEffect, useState } from 'react'
import type { TocItem } from '@/lib/mdx'

/** 文章目錄，會標出目前讀到的段落。 */
export default function Toc({ toc, label }: { toc: TocItem[]; label: string }) {
  const [active, setActive] = useState<string>()

  useEffect(() => {
    const headings = toc.map(({ id }) => document.getElementById(id)).filter((element) => element !== null)
    // 標題捲過畫面上方三分之一時，就算讀到這一段
    const update = () => {
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < window.innerHeight / 3)
      setActive(passed.at(-1)?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [toc])

  return (
    <nav aria-label={label}>
      <ol className="space-y-1 text-sm">
        {toc.map(({ id, text, level }) => (
          <li key={id} className={level === 3 ? 'ps-4' : ''}>
            <a
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className="block py-1 leading-snug text-muted transition-colors hover:text-accent aria-[current=location]:font-bold aria-[current=location]:text-accent"
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
