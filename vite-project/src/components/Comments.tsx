import { useState } from 'react'
import axios from 'axios'
import API from '../api'
import type { Comment } from '../types'

interface Props {
  comments: Comment[]
  onNewComment: (c: Comment) => void
}

export default function Comments({ comments, onNewComment }: Props) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!name.trim() || !message.trim()) {
      setError('Please fill in both fields.')
      return
    }
    setSubmitting(true)
    try {
      const { data } = await axios.post<Comment>(`${API}/comments`, { name, message })
      onNewComment(data)
      setName('')
      setMessage('')
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Failed to post comment. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="w-full flex flex-col gap-3">

      {/* Comment form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 mb-4">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800
                     text-zinc-100 placeholder-zinc-600 text-sm outline-none
                     focus:border-zinc-600 transition-colors"
        />
        <textarea
          placeholder="Say something nice…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          rows={3}
          className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800
                     text-zinc-100 placeholder-zinc-600 text-sm outline-none resize-none
                     focus:border-zinc-600 transition-colors"
        />
        {error && <p className="text-red-400 text-xs">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2.5 rounded-xl font-medium text-sm
                     bg-zinc-100 text-zinc-900 hover:bg-white active:scale-95
                     disabled:opacity-40 transition-all duration-150"
        >
          {submitting ? 'Posting…' : 'Post comment'}
        </button>
      </form>

      {/* Comments list */}
      <div className="flex flex-col gap-2.5">
        {comments.map((c) => (
          <div key={c._id} className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-zinc-100 font-medium text-sm">{c.name}</span>
              <span className="text-zinc-600 text-xs">
                {new Date(c.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">{c.message}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
