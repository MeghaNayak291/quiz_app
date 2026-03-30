const BASE = 'http://localhost:8000'

const api = async (path, opts = {}) => {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Request failed' }))
    throw new Error(err.detail || 'Request failed')
  }
  return res.json()
}

export const fetchDomains      = ()              => api('/domains')
export const fetchQuestions    = (d, s, n = 20)  => api(`/questions/${d}/${encodeURIComponent(s)}?count=${n}`)
export const fetchLeaderboard  = ()              => api('/scores/leaderboard')
export const fetchUserScores   = (email)         => api(`/scores/user/${encodeURIComponent(email)}`)
export const fetchStats        = ()              => api('/scores/stats')
export const submitScore       = (entry)         => api('/scores/submit', { method:'POST', body: JSON.stringify(entry) })
export const sendOTP           = (email)         => api('/auth/send-otp',  { method:'POST', body: JSON.stringify({ email }) })
export const verifyOTP         = (email,otp,nick)=> api('/auth/verify-otp',{ method:'POST', body: JSON.stringify({ email, otp, nickname: nick }) })