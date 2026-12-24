import Link from 'next/link'
import { CATEGORIES } from '@/lib/categories'
import Band from './Band'
import SocialLinks from './SocialLinks'

const linkClass = 'flex min-h-9 items-center hover:underline'

export default function Footer() {
  return (
    <Band as="footer">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 pb-8 pt-16 text-sm sm:grid-cols-[2fr_1fr_1fr_1.4fr] sm:px-6">
        <p className="col-span-2 font-display text-4xl leading-none sm:col-span-1">
          Rochelle
          <br />
          Graduate Life
        </p>
        <nav aria-label="文章分類">
          <h2 className="mb-2 font-bold">分類</h2>
          <ul>
            {CATEGORIES.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={`/categories/${slug}`} className={linkClass}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="網站">
          <h2 className="mb-2 font-bold">網站</h2>
          <ul>
            <li><Link href="/posts" className={linkClass}>所有文章</Link></li>
            <li><Link href="/search" className={linkClass}>搜尋</Link></li>
            <li><Link href="/about" className={linkClass}>關於</Link></li>
            <li><a href="/feed.xml" className={linkClass}>RSS 訂閱</a></li>
          </ul>
        </nav>
        <div className="col-span-2 sm:col-span-1">
          <h2 className="mb-2 font-bold">聯絡</h2>
          <SocialLinks />
        </div>
        <p className="col-span-2 text-xs sm:col-span-4">© 2023–{new Date().getFullYear()} Rochelle Wang</p>
      </div>
    </Band>
  )
}
