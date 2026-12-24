# Rochelle Graduate Life

[**ntnu-blog.vercel.app**](https://ntnu-blog.vercel.app/)

我在師大東亞學系讀研究所期間的部落格，收錄文獻摘要、學期回顧、北京與京都的交換紀錄，以及寫作練習。網站用 Next.js 和 MDX 製作，部署在 Vercel。

![網站首頁](./public/images/screenshot.png)

## 為什麼做這個網站

1. **技術實踐：** 碩一實習時，團隊正計畫導入 Next.js 與靜態生成（SSG），我想從零做一次，弄懂它的開發流程與優勢。
2. **寫作平台：** 替研究所期間大量的寫作與反思，準備一個自己能掌控、可以長期經營的地方。
3. **知識分享：** 把「希望念研究所前就知道的事」留給未來的學弟妹。

## 功能

- 首頁有最新文章、從入學到畢業的學期時間軸，以及四個分類
- 所有文章依年份排列，可以從分類或標籤瀏覽
- 全文搜尋，搜尋結果的網址可以分享
- 文章頁有目錄、閱讀時間、系列文章、上一篇與下一篇，以及相關文章
- 深色與淺色模式，預設跟隨系統設定
- RSS（`/feed.xml`）、sitemap，以及分享連結時的預覽圖
- 用 MDX 寫文章，支援表格等 GitHub 風格的 Markdown；所有頁面在建置時產生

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
description: 顯示在列表和搜尋結果的簡介
category: reading
tags: [貿易, 政治經濟]
---

## 第一個小標題

內文
```

| 欄位 | 說明 |
| --- | --- |
| `title`、`date`、`description` | 必填 |
| `category` | 必填：`reading` 文獻筆記、`essays` 評論與心得、`semesters` 學期紀錄、`exchange` 交換生活 |
| `tags` | 選填，寫新的標籤就會自動多一頁 |
| `series` | 選填，名稱相同的文章會互相連結 |
| `term`、`place` | 選填，學期回顧才需要，會出現在首頁的時間軸 |

缺少必填欄位或分類寫錯時，建置會失敗，並指出是哪個檔案。`##` 和 `###` 標題會自動加入文章目錄。要增加分類，改 `src/lib/categories.ts`。

## 專案結構

```
posts/                  文章
src/
├── app/                頁面、RSS、sitemap
│   ├── component/      共用元件
│   ├── posts/          所有文章、文章頁
│   ├── categories/     分類
│   ├── tags/           標籤
│   ├── search/         搜尋頁
│   └── globals.css     淺色與深色的顏色
└── lib/
    ├── categories.ts   分類的名稱與說明
    ├── posts.ts        讀取、排序和關聯文章
    ├── search.ts       搜尋與排序結果
    └── mdx.ts          轉換 MDX 並產生目錄
tests/                  Playwright 測試
```

## 參考資料

- [esteban_site](https://github.com/3stbn/esteban_site) 與[教學影片](https://www.youtube.com/watch?v=XGLRr7hrr1w)
- [nextjs-tailwind-contentlayer-blog-starter](https://github.com/Kamigami55/nextjs-tailwind-contentlayer-blog-starter)
- [iThome 鐵人賽系列文章](https://ithelp.ithome.com.tw/users/20130695/ironman/5397)

## 作者

Rochelle Wang：[GitHub](https://github.com/rochelwang1205)、[Twitter](https://twitter.com/RochelWang4)
