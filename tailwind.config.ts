import typography from '@tailwindcss/typography'
import type { Config } from 'tailwindcss'

const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`
const solid = (name: string) => `rgb(var(--${name}))`

const config: Config = {
  content: ['./src/app/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // 顏色的值在 globals.css，深色模式只要換那裡
      colors: {
        paper: color('paper'),
        wash: color('wash'),
        ink: color('ink'),
        muted: color('muted'),
        line: color('line'),
        accent: color('accent'),
      },
      fontFamily: {
        // 和 logo 相近的窄體字，只用在數字和英文
        display: ['var(--font-display)', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': solid('ink'),
            '--tw-prose-headings': solid('ink'),
            '--tw-prose-bold': solid('ink'),
            '--tw-prose-links': solid('accent'),
            '--tw-prose-counters': solid('muted'),
            '--tw-prose-bullets': solid('accent'),
            '--tw-prose-quotes': solid('muted'),
            '--tw-prose-quote-borders': solid('line'),
            '--tw-prose-hr': solid('line'),
            '--tw-prose-code': solid('ink'),
            '--tw-prose-pre-code': solid('ink'),
            '--tw-prose-pre-bg': solid('wash'),
            '--tw-prose-th-borders': solid('line'),
            '--tw-prose-td-borders': solid('line'),
            lineHeight: '1.9',
            // 中文不適合斜體，也不要自動加上原文沒有的引號
            blockquote: { fontStyle: 'normal', fontWeight: 'inherit', quotes: 'none' },
          },
        },
      },
    },
  },
  plugins: [typography],
}
export default config
