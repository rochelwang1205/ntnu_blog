'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { search, searchWords } from '@/lib/search'
import type { SearchEntry } from '../search-index.json/route'

/** 標出符合的關鍵字。 */
function Highlight({ text, words }: { text: string; words: string[] }) {
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'))
  // split 會把符合的部分放在奇數位置
  return parts.map((part, index) =>
    index % 2 ? <mark key={index} className="bg-accent/20 text-inherit">{part}</mark> : part,
  )
}

export default function SearchBox() {
  const [query, setQuery] = useState(useSearchParams().get('q') ?? '')
  const [entries, setEntries] = useState<SearchEntry[]>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch('/search-index.json')
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then(setEntries)
      .catch(() => setFailed(true))
  }, [])

  const words = searchWords(query)
  const results = useMemo(() => (entries ? search(entries, query) : []), [entries, query])

  const update = (value: string) => {
    setQuery(value)
    const q = value.trim()
    window.history.replaceState(null, '', q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }

  let status = '可以找標題、標籤和文章內容，用空格分開多個關鍵字。'
  if (failed) status = '搜尋資料沒有載入，請重新整理再試一次。'
  else if (words.length > 0 && !entries) status = '正在載入文章…'
  else if (words.length > 0) status = results.length > 0 ? `找到 ${results.length} 篇` : '沒有符合的文章，換個關鍵字試試看。'

  return (
    <>
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(event) => update(event.target.value)}
          aria-label="搜尋文章"
          placeholder="例如：貿易、北京、Copeland"
          className="h-14 w-full rounded-lg border border-line bg-wash px-4 text-lg placeholder:text-muted"
        />
      </form>
      <p role="status" className="mt-3 text-sm text-muted">{status}</p>
      <ol className="mt-8 divide-y divide-line">
        {results.map((result) => (
          <li key={result.url} className="py-5">
            <p className="text-sm text-muted">
              <span className="font-display text-lg tracking-wide">{result.date.replaceAll('-', '.')}</span> {result.category}
            </p>
            <h2 className="mt-1 text-lg font-bold">
              <Link href={result.url} className="transition-colors hover:text-accent">
                <Highlight text={result.title} words={words} />
              </Link>
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">
              <Highlight text={result.snippet} words={words} />
            </p>
          </li>
        ))}
      </ol>
    </>
  )
}
