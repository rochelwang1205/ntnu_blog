import fs from 'node:fs'
import { expect, test } from '@playwright/test'

const slugs = fs.readdirSync('posts').map((file) => file.replace(/\.mdx$/, ''))

test('every post opens, has its own title, and fits a phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  for (const slug of slugs) {
    const response = await page.goto(`/posts/${slug}`, { waitUntil: 'domcontentloaded' })
    expect(response?.status(), slug).toBe(200)
    await expect(page, slug).toHaveTitle(/.+ \| Rochelle Graduate Life$/)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, `${slug} scrolls sideways`).toBeLessThanOrEqual(0)
  }
})

test('the home pages list every post once, newest first', async ({ page }) => {
  const seen: string[] = []
  const dates: string[] = []
  let url: string | null = '/'
  while (url) {
    await page.goto(url)
    for (const link of await page.locator('main h2 a').all()) {
      seen.push((await link.getAttribute('href'))!.replace('/posts/', ''))
    }
    for (const time of await page.locator('main time').all()) {
      dates.push((await time.getAttribute('datetime'))!)
    }
    const next = page.getByRole('link', { name: 'next →' })
    url = (await next.count()) > 0 ? await next.getAttribute('href') : null
  }
  expect([...seen].sort()).toEqual([...slugs].sort())
  expect(dates).toEqual([...dates].sort().reverse())
})

test('out-of-range page numbers still show posts', async ({ page }) => {
  for (const value of ['999', '-1', '1.5', 'abc']) {
    await page.goto(`/?page=${value}`)
    await expect(page.locator('main h2').first(), value).toBeVisible()
  }
})

test('markdown tables are rendered as tables', async ({ page }) => {
  await page.goto('/posts/review-exchange-pku-summary')
  await expect(page.getByRole('cell', { name: 'RMB 1334.29' })).toBeVisible()
})

test('the table of contents scrolls to its heading, below the sticky header', async ({ page }) => {
  await page.goto('/posts/review-exchange-pku-summary')
  await page.getByRole('navigation', { name: '文章目錄' }).getByRole('link', { name: '住宿' }).click()
  const heading = page.getByRole('heading', { name: '住宿' })
  await expect(heading).toBeInViewport()
  const header = (await page.getByRole('navigation').first().boundingBox())!
  await expect
    .poll(async () => (await heading.boundingBox())!.y)
    .toBeGreaterThanOrEqual(header.y + header.height)
})

test('the theme switch changes the theme and survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('switch', { name: '切換深色模式' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('unknown posts return 404', async ({ page }) => {
  const response = await page.goto('/posts/nope')
  expect(response?.status()).toBe(404)
})
