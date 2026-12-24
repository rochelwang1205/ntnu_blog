import type { SearchEntry } from '@/app/search-index.json/route'

export type SearchResult = SearchEntry & { snippet: string }

const SNIPPET = 90

/** 每個關鍵字都要出現；標題符合的排最前面，再來是標籤，最後是內文。 */
export function search(entries: SearchEntry[], query: string): SearchResult[] {
  const words = searchWords(query)
  if (words.length === 0) return []
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase()
      const labels = [entry.category, ...entry.tags].join(' ').toLowerCase()
      const text = entry.text.toLowerCase()
      const scores = words.map((word) => (title.includes(word) ? 9 : labels.includes(word) ? 3 : text.includes(word) ? 1 : 0))
      const first = Math.min(...words.map((word) => text.indexOf(word)).filter((index) => index >= 0))
      const start = Number.isFinite(first) ? Math.max(0, first - 20) : 0
      const snippet = `${start > 0 ? '…' : ''}${entry.text.slice(start, start + SNIPPET)}…`
      return { entry: { ...entry, snippet }, score: scores.includes(0) ? 0 : scores.reduce<number>((sum, score) => sum + score, 0) }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.entry.date.localeCompare(a.entry.date))
    .map(({ entry }) => entry)
}

export const searchWords = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean)
