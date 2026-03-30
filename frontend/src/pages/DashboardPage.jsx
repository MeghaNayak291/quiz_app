import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { fetchUserScores } from '../api/quiz'
import SubjectIcon from '../components/icons/SubjectIcons'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate  = useNavigate()
  const [scores, setScores]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { navigate('/auth'); return }
    fetchUserScores(user.email).then(d => { setScores(d.scores); setLoading(false) }).catch(() => setLoading(false))
  }, [user])

  if (!user) return null

  const total  = scores.length
  const avgPct = total ? Math.round(scores.reduce((a,s) => a + (s.score/s.total)*100, 0) / total) : 0
  const best   = total ? Math.max(...scores.map(s => Math.round((s.score/s.total)*100))) : 0

  const bySubject = {}
  scores.forEach(s => {
    if (!bySubject[s.subject]) bySubject[s.subject] = []
    bySubject[s.subject].push(Math.round((s.score/s.total)*100))
  })

  const statCards = [
    { label:'Best Score', value:`${best}%`, color:'#ffd700' },
    { label:'Avg Score',  value:`${avgPct}%`, color:'var(--accent)' },
    { label:'Total Quizzes', value:total, color:'var(--accent2)' },
    { label:'Subjects Tried', value:Object.keys(bySubject).length, color:'#ec4899' },
  ]

  return (
    <div style={{ maxWidth:'900px', margin:'0 auto', padding:'40px 20px' }}>
      <div className="fadeUp" style={{ marginBottom:'36px' }}>
        <p style={{ color:'var(--muted)', fontSize:'0.85rem', marginBottom:'6px' }}>Welcome back</p>
        <h1 style={{ fontSize:'2.2rem' }}>
          <span style={{ color:'var(--accent)' }}>{user.nickname}</span>
        </h1>
        <p style={{ color:'var(--muted)', fontSize:'0.88rem' }}>{user.email}</p>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:'14px', marginBottom:'32px' }}>
        {statCards.map((c, i) => (
          <div key={c.label} className="fadeUp glass" style={{
            animationDelay:`${i*0.07}s`, padding:'20px',
          }}>
            <div style={{ fontFamily:"'Bebas Neue'", fontSize:'2.2rem', color:c.color, letterSpacing:'2px', lineHeight:1 }}>{c.value}</div>
            <div style={{ color:'var(--muted)', fontSize:'0.8rem', marginTop:'4px' }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Subject bars */}
      {Object.keys(bySubject).length > 0 && (
        <div className="glass fadeUp" style={{ padding:'24px', marginBottom:'20px' }}>
          <h3 style={{ fontSize:'1rem', marginBottom:'20px', color:'var(--muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'1px' }}>
            Subject Performance
          </h3>
          {Object.entries(bySubject).map(([subject, attempts]) => {
            const avg = Math.round(attempts.reduce((a,b)=>a+b,0)/attempts.length)
            const color = avg>=80?'var(--success)':avg>=50?'var(--accent)':'var(--danger)'
            return (
              <div key={subject} style={{ marginBottom:'18px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                    <SubjectIcon subject={subject} size={20}/>
                    <span style={{ fontWeight:600, fontSize:'0.9rem' }}>{subject}</span>
                  </div>
                  <span style={{ color:'var(--muted)', fontSize:'0.82rem' }}>
                    <span style={{ color, fontWeight:700 }}>{avg}%</span>
                    &nbsp;· {attempts.length} attempt{attempts.length>1?'s':''}
                  </span>
                </div>
                <div style={{ height:'6px', background:'var(--bg3)', borderRadius:'3px' }}>
                  <div style={{
                    height:'100%', borderRadius:'3px', width:`${avg}%`,
                    background:color, boxShadow:`0 0 8px ${color}`,
                    transition:'width 0.8s cubic-bezier(.16,1,.3,1)',
                  }}/>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Recent */}
      {scores.length > 0 && (
        <div className="glass fadeUp" style={{ padding:'24px' }}>
          <h3 style={{ fontSize:'1rem', marginBottom:'20px', color:'var(--muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'1px' }}>
            Recent Attempts
          </h3>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.88rem' }}>
              <thead>
                <tr style={{ borderBottom:'1px solid var(--border)' }}>
                  {['Subject','Domain','Score','%','Time'].map(h => (
                    <th key={h} style={{ padding:'8px 12px', textAlign:'left', color:'var(--muted)', fontWeight:500, whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...scores].reverse().slice(0,10).map((s, i) => {
                  const pct = Math.round((s.score/s.total)*100)
                  return (
                    <tr key={i} style={{ borderBottom:'1px solid var(--border)' }}
                      onMouseEnter={e => e.currentTarget.style.background='var(--bg2)'}
                      onMouseLeave={e => e.currentTarget.style.background='transparent'}
                    >
                      <td style={{ padding:'12px', display:'flex', alignItems:'center', gap:'8px' }}>
                        <SubjectIcon subject={s.subject} size={18}/>
                        {s.subject}
                      </td>
                      <td style={{ padding:'12px', color:'var(--muted)', textTransform:'capitalize' }}>{s.domain}</td>
                      <td style={{ padding:'12px', fontWeight:700, color:'var(--accent)' }}>{s.score}/{s.total}</td>
                      <td style={{ padding:'12px', color: pct>=70?'var(--success)':pct>=50?'var(--warning)':'var(--danger)', fontWeight:700 }}>{pct}%</td>
                      <td style={{ padding:'12px', color:'var(--muted)' }}>{s.time_taken}s</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!loading && scores.length === 0 && (
        <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--muted)' }}>
          <div style={{ marginBottom:'16px' }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ margin:'0 auto', display:'block' }}>
              <circle cx="24" cy="24" r="20" fill="none" stroke="var(--border)" strokeWidth="1.5"/>
              <path d="M24 16v8M24 30h.01" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <p style={{ marginBottom:'16px' }}>No quizzes taken yet.</p>
          <button onClick={() => navigate('/')} style={{
            background:'var(--accent)', color:'#070910', border:'none',
            padding:'10px 24px', borderRadius:'var(--radius-sm)', fontWeight:700, cursor:'pointer',
          }}>Start Playing</button>
        </div>
      )}
    </div>
  )
}