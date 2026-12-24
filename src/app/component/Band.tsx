import band from 'public/images/Rochelle-Blog_web-footer-visual_1920-400px.webp'

/** 首頁開頭和頁尾共用的紫色顆粒漸層。深色模式染成深紫，文字改用淺色。 */
export default function Band({ as: Tag = 'div', children }: { as?: 'section' | 'footer' | 'div'; children: React.ReactNode }) {
  return (
    <Tag className="relative isolate">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-bottom dark:bg-[#32236b] dark:bg-blend-multiply"
        style={{ backgroundImage: `url(${band.src})` }}
      />
      {children}
    </Tag>
  )
}
