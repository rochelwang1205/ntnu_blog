import type { Metadata } from 'next'
import { Suspense } from 'react'
import PageHeader from '../component/PageHeader'
import SearchBox from './SearchBox'

export const metadata: Metadata = { title: '搜尋', robots: { index: false } }

export default function SearchPage() {
  return (
    <div className="mx-auto min-h-[70vh] max-w-3xl px-4 pb-20 sm:px-6">
      <PageHeader title="搜尋" />
      {/* 網址裡的關鍵字只有瀏覽器知道 */}
      <Suspense>
        <SearchBox />
      </Suspense>
    </div>
  )
}
