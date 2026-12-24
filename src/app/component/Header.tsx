import Image from 'next/image'
import Link from 'next/link'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { SITE_NAME } from '@/lib/site'
import logoBlack from 'public/images/Rochelle-Blog_logo-black.png'
import logoWhite from 'public/images/Rochelle-Blog_logo-white.png'
import NavLink from './NavLink'
import ThemeSwitch from './ThemeSwitch'

// 手機上只露出 logo 左邊的八角形，導覽列才放得下全部連結
const logoClass = 'h-16 w-auto max-w-none -ml-1'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-1 px-4 sm:px-6">
        <Link href="/" aria-label={`${SITE_NAME} 首頁`} className="mr-auto block w-9 overflow-hidden sm:w-auto">
          {/* 兩個 logo 都放進 HTML，由 CSS 依主題顯示，載入時不會閃一下 */}
          <Image priority src={logoBlack} alt="" sizes="160px" className={`${logoClass} dark:hidden`} />
          <Image priority src={logoWhite} alt="" sizes="160px" className={`${logoClass} hidden dark:block`} />
        </Link>
        <nav aria-label="主選單" className="flex">
          <NavLink href="/posts">文章</NavLink>
          <NavLink href="/categories">分類</NavLink>
          <NavLink href="/about">關於</NavLink>
        </nav>
        <Link
          href="/search"
          aria-label="搜尋"
          className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
        >
          <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
        </Link>
        <ThemeSwitch />
      </div>
    </header>
  )
}
