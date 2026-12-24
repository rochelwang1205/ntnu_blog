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

test('the post list shows every post once, newest first', async ({ page }) => {
  await page.goto('/posts')
  const links = page.locator('main h3 a')
  const seen = await links.evaluateAll((all) => all.map((a) => a.getAttribute('href')!.replace('/posts/', '')))
  expect([...seen].sort()).toEqual([...slugs].sort())
  const dates = await page.locator('main time').evaluateAll((all) => all.map((time) => time.getAttribute('datetime')!))
  expect(dates).toEqual([...dates].sort().reverse())
})

test('every category and tag page opens, and the categories cover all posts', async ({ page }) => {
  await page.goto('/categories')
  const urls = await page
    .locator('main a')
    .evaluateAll((all) => all.map((a) => a.getAttribute('href')!))
  let inCategories = 0
  for (const url of urls) {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' })
    expect(response?.status(), url).toBe(200)
    const count = await page.locator('main h3 a').count()
    expect(count, url).toBeGreaterThan(0)
    if (url.startsWith('/categories/')) inCategories += count
  }
  expect(inCategories).toBe(slugs.length)
})

test('the main pages fit a phone screen in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const url of ['/', '/posts', '/categories', '/about', '/search?q=貿易', '/nope']) {
      await page.goto(url)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `${url} scrolls sideways`).toBeLessThanOrEqual(0)
    }
  }
})

test('the home timeline runs from the first semester to the last', async ({ page }) => {
  await page.goto('/')
  const dates = await page
    .getByRole('region', { name: '從入學到畢業' })
    .locator('time')
    .evaluateAll((all) => all.map((time) => time.getAttribute('datetime')!))
  expect(dates).toHaveLength(8)
  expect(dates).toEqual([...dates].sort())
})

test('search finds words in the text, needs every word, and keeps the query in the address', async ({ page }) => {
  await page.goto('/search')
  const box = page.getByRole('searchbox', { name: '搜尋文章' })
  await box.fill('貿易預期')
  await expect(page.getByRole('link', { name: 'Copeland (1996) 摘要' })).toBeVisible()
  await expect(page.locator('mark').first()).toHaveText('貿易預期')
  await box.fill('copeland 沒有這個詞')
  await expect(page.getByRole('status')).toContainText('沒有符合的文章')
  await box.fill('(')
  await expect(page.getByRole('status')).toContainText('找到')
  await box.fill('正念')
  await expect(page).toHaveURL(/q=/)
  await page.reload()
  await expect(box).toHaveValue('正念')
  await expect(page.getByRole('status')).toContainText('找到')
})

test('a series links its posts in order, and neighbours lead both ways', async ({ page }) => {
  await page.goto('/posts/review-exchange-pku-murmur-2')
  const series = page.getByRole('navigation', { name: '系列文章' })
  await expect(series.getByRole('listitem')).toHaveText([/^①/, /^②.*這一篇/, /^③/, /^④/])
  const neighbours = page.getByRole('navigation', { name: '上一篇與下一篇' })
  await neighbours.getByRole('link', { name: /下一篇/ }).click()
  await expect(page).toHaveURL(/murmur-3$/)
  await neighbours.getByRole('link', { name: /上一篇/ }).click()
  await expect(page).toHaveURL(/murmur-2$/)
})

test('the RSS feed lists every post', async ({ request }) => {
  const response = await request.get('/feed.xml')
  expect(response.headers()['content-type']).toContain('application/rss+xml')
  expect((await response.text()).match(/<item>/g)).toHaveLength(slugs.length)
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
  const header = (await page.getByRole('banner').boundingBox())!
  await expect
    .poll(async () => (await heading.boundingBox())!.y)
    .toBeGreaterThanOrEqual(header.y + header.height)
  await expect(page.getByRole('navigation', { name: '文章目錄' }).locator('[aria-current=location]')).toHaveText('住宿')
})

test('the theme switch changes the theme and survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('switch', { name: '深色模式' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('unknown posts return 404', async ({ page }) => {
  const response = await page.goto('/posts/nope')
  expect(response?.status()).toBe(404)
})
