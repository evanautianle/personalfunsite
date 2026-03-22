import { useEffect, useState } from 'react'
import axios from 'axios'
import API from './api'
import type { Link, Comment } from './types'
import LinkList from './components/LinkList'
import Comments from './components/Comments'
import NowPlaying from './components/NowPlaying'


const PROFILE = {
  name: 'evans things',
  handle: '@evan.au05',
  bio: 'meow',
  avatar: '/pfp.webp',
}

export default function App() {
  const [links, setLinks] = useState<Link[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [linksLoading, setLinksLoading] = useState(true)

  useEffect(() => {
    axios
      .get<Link[]>(`${API}/links`)
      .then(({ data }) => setLinks(data))
      .finally(() => setLinksLoading(false))

    axios.get<Comment[]>(`${API}/comments`).then(({ data }) => setComments(data))
  }, [])

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex justify-center px-5 pt-8 pb-16">
      <div className="w-full max-w-sm flex flex-col gap-8">

        <div className="flex items-center gap-3">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="w-12 h-12 rounded-full object-cover border border-zinc-800 shrink-0"
          />
          <div className="flex flex-col leading-tight">
            <h1 className="text-zinc-100 text-base font-semibold tracking-tight">{PROFILE.name}</h1>
            <a
              href={`https://instagram.com/${PROFILE.handle.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 text-sm hover:text-zinc-300 transition-colors w-fit"
            >
              {PROFILE.handle}
            </a>
            <p className="text-zinc-400 text-sm">{PROFILE.bio}</p>
          </div>
        </div>

        <section className="flex flex-col gap-2">
          <span className="text-zinc-600 text-xs font-medium uppercase tracking-widest">listening to</span>
          <NowPlaying />
        </section>

        <section className="flex flex-col gap-2">
          <span className="text-zinc-600 text-xs font-medium uppercase tracking-widest">find me on</span>
          <div className="flex flex-col gap-2">
            <a
              href="https://stats.fm/unhappykirby"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-100 font-medium text-sm transition-all duration-150 flex items-center gap-3"
            >
              <img src="/statsfm.png" alt="" className="w-5 h-5 object-contain grayscale" />
              stats.fm
            </a>
            <a
              href="https://letterboxd.com/evanfemboy/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-100 font-medium text-sm transition-all duration-150 flex items-center gap-3"
            >
              <img src="/letterboxd.png" alt="" className="w-5 h-5 object-contain grayscale" />
              Letterboxd
            </a>
            <a
              href="https://leagueofcomicgeeks.com/profile/iloveguygardener"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-100 font-medium text-sm transition-all duration-150 flex items-center gap-3"
            >
              <img src="/locg.png" alt="" className="w-5 h-5 object-contain grayscale" />
              League of Comic Geeks
            </a>
          </div>
        </section>

        {(links.length > 0 || linksLoading) && (
          <section className="flex flex-col gap-2">
            <span className="text-zinc-600 text-xs font-medium uppercase tracking-widest">links</span>
            <LinkList links={links} loading={linksLoading} />
          </section>
        )}

        <section className="flex flex-col gap-2">
          <span className="text-zinc-600 text-xs font-medium uppercase tracking-widest">guestbook</span>
          <Comments
            comments={comments}
            onNewComment={(c) => setComments((prev) => [c, ...prev])}
          />
        </section>

      </div>
    </main>
  )
}
