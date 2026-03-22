import { Router } from 'express'

const router = Router()

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET
const REDIRECT_URI = 'http://127.0.0.1:5000/api/spotify/callback'
const SCOPES = 'user-read-currently-playing user-read-recently-played'

router.get('/login', (_req, res) => {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
  })
  res.redirect(`https://accounts.spotify.com/authorize?${params}`)
})

router.get('/callback', async (req, res) => {
  const code = req.query.code
  if (!code) return res.status(400).send('Missing code')

  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: REDIRECT_URI,
  })

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')}`,
    },
    body,
  })

  const data = await response.json()

  if (!response.ok) return res.status(500).json(data)

  res.send(`
    <h2>Authorization successful!</h2>
    <p>Copy this refresh token into your <code>.env</code> as <code>SPOTIFY_REFRESH_TOKEN</code>:</p>
    <pre style="background:#111;color:#0f0;padding:16px;border-radius:8px;word-break:break-all">${data.refresh_token}</pre>
    <p>Then restart your server.</p>
  `)
})

async function getAccessToken() {
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: process.env.SPOTIFY_REFRESH_TOKEN,
  })

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')}`,
    },
    body,
  })

  const data = await response.json()
  return data.access_token
}

async function getRecentlyPlayed(headers) {
  const rpRes = await fetch(
    'https://api.spotify.com/v1/me/player/recently-played?limit=1',
    { headers }
  )
  const rpData = await rpRes.json()
  const track = rpData.items?.[0]?.track
  if (!track) return { isPlaying: false, track: null }
  return {
    isPlaying: false,
    track: {
      title: track.name,
      artist: track.artists.map((a) => a.name).join(', '),
      albumArt: track.album.images[0]?.url ?? null,
      songUrl: track.external_urls.spotify,
    },
  }
}

router.get('/now-playing', async (_req, res) => {
  try {
    const token = await getAccessToken()
    const headers = { Authorization: `Bearer ${token}` }

    const npRes = await fetch('https://api.spotify.com/v1/me/player/currently-playing', { headers })

    if (npRes.status === 204 || npRes.status === 404 || npRes.status === 401) {
      return res.json(await getRecentlyPlayed(headers))
    }

    const npData = await npRes.json()
    const track = npData.item
    if (!track) return res.json(await getRecentlyPlayed(headers))

    return res.json({
      isPlaying: npData.is_playing,
      track: {
        title: track.name,
        artist: track.artists.map((a) => a.name).join(', '),
        albumArt: track.album.images[0]?.url ?? null,
        songUrl: track.external_urls.spotify,
      },
    })
  } catch (err) {
    console.error('Spotify error:', err)
    res.status(500).json({ error: 'Failed to fetch Spotify data' })
  }
})

export default router
