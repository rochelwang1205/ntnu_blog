export const CATEGORIES = [
  { slug: 'reading', name: '文獻筆記', description: '國際關係、政治經濟與區域研究的摘要、導讀和翻譯。' },
  { slug: 'essays', name: '評論與心得', description: '讀完之後，自己想說的話。' },
  { slug: 'semesters', name: '學期紀錄', description: '讀書計畫、學期回顧，還有寒暑假做了什麼。' },
  { slug: 'exchange', name: '交換生活', description: '在北京大學和立命館大學交換的日子。' },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']

export const getCategory = (slug: string) => CATEGORIES.find((category) => category.slug === slug)
