import type { Root } from 'hast'
import { toString } from 'hast-util-to-string'
import { compileMDX } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { visit } from 'unist-util-visit'

export type TocItem = { id: string; text: string; level: 2 | 3 }

/** 收集 h2、h3 當作文章目錄；要放在 rehype-slug 後面，才拿得到 id。 */
function rehypeToc(toc: TocItem[]) {
  return () => (tree: Root) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'h2' && node.tagName !== 'h3') return
      const text = toString(node).trim()
      if (text) toc.push({ id: String(node.properties.id), text, level: node.tagName === 'h2' ? 2 : 3 })
    })
  }
}

export async function renderPost(source: string) {
  const toc: TocItem[] = []
  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, rehypeToc(toc)],
      },
    },
  })
  return { content, toc }
}
