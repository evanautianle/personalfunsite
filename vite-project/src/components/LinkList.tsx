import type { Link } from '../types'

interface Props {
  links: Link[]
  loading: boolean
}

export default function LinkList({ links, loading }: Props) {
  if (loading) {
    return (
      <div className="flex flex-col gap-2.5 w-full">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 rounded-xl bg-zinc-900 animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {links.map((link) => (
        <a
          key={link._id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 px-4 rounded-lg font-medium text-sm
                     bg-zinc-900 hover:bg-zinc-800 active:scale-95
                     border border-zinc-800 hover:border-zinc-700
                     text-zinc-100 transition-all duration-150"
        >
          {link.label}
        </a>
      ))}
    </div>
  )
}
