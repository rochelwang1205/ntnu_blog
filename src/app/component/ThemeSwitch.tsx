'use client'

import { useSyncExternalStore } from 'react'
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { useTheme } from 'next-themes'

const noopSubscribe = () => () => {}

/** 伺服器端不知道使用者的主題，所以 hydration 完成後才回傳 true。 */
const useMounted = () => useSyncExternalStore(noopSubscribe, () => true, () => false)

export default function ThemeSwitch() {
  const { setTheme, resolvedTheme } = useTheme()
  const dark = useMounted() && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="深色模式"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
    >
      {/* 圖示由 CSS 依主題顯示，載入時不會閃一下 */}
      <MoonIcon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <SunIcon className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </button>
  )
}
