# Rochelle Graduate Life

[**ntnu-blog.vercel.app**](https://ntnu-blog.vercel.app/)

我在師大東亞學系讀研究所期間的部落格，收錄文獻摘要、學期回顧、北京與京都的交換紀錄，以及寫作練習。網站用 Next.js 和 MDX 製作，部署在 Vercel。

![網站首頁](./public/images/screenshot.png)

## 為什麼做這個網站

1. **技術實踐：** 碩一實習時，團隊正計畫導入 Next.js 與靜態生成（SSG），我想從零做一次，弄懂它的開發流程與優勢。
2. **寫作平台：** 替研究所期間大量的寫作與反思，準備一個自己能掌控、可以長期經營的地方。
3. **知識分享：** 把「希望念研究所前就知道的事」留給未來的學弟妹。

## 功能

- 用 MDX 寫文章，支援表格等 GitHub 風格的 Markdown
- 建置時產生每一篇文章的靜態頁面
- 自動產生文章目錄，桌機在側欄，手機在文章開頭
- 深色與淺色模式，預設跟隨系統設定
- 每篇文章有自己的標題與描述，並提供 sitemap

## 技術

| 用途 | 工具 |
| --- | --- |
| 框架 | Next.js 16（App Router）、React 19、TypeScript |
| 內容 | MDX、next-mdx-remote、gray-matter |
| 樣式 | Tailwind CSS 3、Typography 外掛、next-themes |
| 測試 | Playwright、ESLint |
| 部署 | Vercel |

## 開始使用

需要 Node.js 22 和 npm。

```bash
npm install
npm run dev
```

打開 http://localhost:3000 就能看到網站。

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 產生正式版 |
| `npm run start` | 啟動正式版 |
| `npm run lint` | 檢查程式碼 |
| `npm run typecheck` | 檢查型別 |
| `npm test` | 測試正式版，要先執行 `npm run build` |

第一次執行測試前，先用 `npx playwright install chromium` 安裝瀏覽器。

## 新增文章

在 `posts/` 新增一個 `.mdx` 檔，檔名就是網址：`posts/my-note.mdx` 會出現在 `/posts/my-note`。

```mdx
---
title: 文章標題
date: 2026-06-07
description: 顯示在首頁和搜尋結果的簡介
---

## 第一個小標題

內文
```

三個欄位都要填，缺少時建置會失敗，並指出是哪個檔案。`##` 和 `###` 標題會自動加入文章目錄。

## 專案結構

```
posts/               文章
src/
├── app/             頁面、版面與 sitemap
│   ├── component/   頁首、頁尾、主題切換
│   └── posts/[slug] 文章頁
└── lib/
    ├── posts.ts     讀取與排序文章
    └── mdx.ts       轉換 MDX 並產生目錄
tests/               Playwright 測試
```

## 未來規劃

- [ ] 文章標籤與篩選
- [ ] 全文搜尋

## 參考資料

- [esteban_site](https://github.com/3stbn/esteban_site) 與[教學影片](https://www.youtube.com/watch?v=XGLRr7hrr1w)
- [nextjs-tailwind-contentlayer-blog-starter](https://github.com/Kamigami55/nextjs-tailwind-contentlayer-blog-starter)
- [iThome 鐵人賽系列文章](https://ithelp.ithome.com.tw/users/20130695/ironman/5397)

## 作者

Rochelle Wang：[GitHub](https://github.com/rochelwang1205)、[Twitter](https://twitter.com/RochelWang4)
