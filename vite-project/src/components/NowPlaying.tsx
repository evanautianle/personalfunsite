import { useEffect, useState } from 'react'
import axios from 'axios'
import API from '../api'

interface SpotifyTrack {
  title: string
  artist: string
  albumArt: string | null
  songUrl: string
}

interface NowPlayingData {
  isPlaying: boolean
  track: SpotifyTrack | null
}

export default function NowPlaying() {
  const [data, setData] = useState<NowPlayingData | null>(null)

  useEffect(() => {
    function fetchNowPlaying() {
      axios
        .get<NowPlayingData>(`${API}/spotify/now-playing`)
        .then(({ data }) => setData(data))
        .catch(() => {})
    }

    fetchNowPlaying()
    const interval = setInterval(fetchNowPlaying, 30_000)
    return () => clearInterval(interval)
  }, [])

  if (!data?.track) return null

  return (
    <a
      href={data.track.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 w-full py-3 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all duration-150"
    >
      {data.track.albumArt && (
        <img
          src={data.track.albumArt}
          alt="album art"
          className="w-9 h-9 rounded object-cover shrink-0"
        />
      )}
      <div className="flex flex-col min-w-0">
        <span className="text-zinc-500 text-xs mb-0.5">
          {data.isPlaying ? '▶ now playing' : '⏸ last played'}
        </span>
        <span className="text-zinc-100 text-sm font-medium truncate">{data.track.title}</span>
        <span className="text-zinc-500 text-xs truncate">{data.track.artist}</span>
      </div>
    </a>
  )
}
