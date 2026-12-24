'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const current = usePathname().startsWith(href)
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className="flex h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-muted transition-colors hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink sm:px-3"
    >
      {children}
    </Link>
  )
}
