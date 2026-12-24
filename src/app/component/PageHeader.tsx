export default function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="pb-10 pt-12 sm:pt-16">
      <h1 className="text-3xl font-black sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 text-muted">{children}</div>}
    </header>
  )
}
