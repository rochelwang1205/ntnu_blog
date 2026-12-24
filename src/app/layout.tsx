import type { Metadata } from 'next'
import { Inter, Pathway_Gothic_One } from 'next/font/google'
import './globals.css'
import Header from './component/Header'
import Footer from './component/Footer'
import { Providers } from './providers'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

const inter = Inter({ subsets: ['latin'] })
const display = Pathway_Gothic_One({ subsets: ['latin'], weight: '400', variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: { siteName: SITE_NAME, locale: 'zh_TW', type: 'website', images: '/images/og.jpg' },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW" className={display.variable} suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2"
          >
            跳到內容
          </a>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main" className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
