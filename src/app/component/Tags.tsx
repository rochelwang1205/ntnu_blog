import Link from 'next/link'

export default function Tags({ tags }: { tags: { name: string; count?: number }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map(({ name, count }) => (
        <li key={name}>
          <Link
            href={`/tags/${encodeURIComponent(name)}`}
            className="flex min-h-9 items-center gap-1.5 rounded-lg bg-wash px-3 text-sm transition-colors hover:text-accent"
          >
            {name}
            {count !== undefined && <span className="font-display text-base text-muted">{count}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
