import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { fetchLeaderboard, fetchStats } from '../api/quiz'
import SubjectIcon from '../components/icons/SubjectIcons'

const MEDAL = ['🥇', '🥈', '🥉']

export default function LeaderboardPage() {
    const { user } = useAuth()
    const [board, setBoard] = useState([])
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([fetchLeaderboard(), fetchStats()])
            .then(([lb, st]) => { setBoard(lb.leaderboard); setStats(st); setLoading(false) })
            .catch(() => setLoading(false))
    }, [])

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
            <div className="fadeUp" style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.4rem', marginBottom: '8px' }}>
                    Global <span style={{ color: 'var(--accent)' }}>Rankings</span>
                </h1>
                <p style={{ color: 'var(--muted)' }}>Top performers across all subjects</p>
            </div>

            {/* Global stats */}
            {stats && (
                <div style={{ display: 'flex', gap: '14px', marginBottom: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {[
                        ['Total Attempts', stats.total_attempts],
                        ['Avg Score', `${stats.avg_score}%`],
                        ['Players', stats.total_players],
                    ].map(([lbl, val]) => (
                        <div key={lbl} className="glass" style={{ padding: '16px 28px', textAlign: 'center', flex: '1', minWidth: '120px' }}>
                            <div style={{ fontFamily: "'Bebas Neue'", fontSize: '1.8rem', color: 'var(--accent)', letterSpacing: '2px' }}>{val}</div>
                            <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{lbl}</div>
                        </div>
                    ))}
                </div>
            )}

            {/* Table */}
            <div className="glass" style={{ overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ padding: '60px', textAlign: 'center' }}>
                        <div style={{
                            width: '36px', height: '36px', border: '2px solid var(--bg3)',
                            borderTopColor: 'var(--accent)', borderRadius: '50%',
                            animation: 'spin 0.8s linear infinite', margin: '0 auto',
                        }} />
                    </div>
                ) : board.length === 0 ? (
                    <div style={{ padding: '60px', textAlign: 'center', color: 'var(--muted)' }}>
                        No scores yet. Be the first! 🚀
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
                                {['Rank', 'Player', 'Subject', 'Score', 'Pct', 'Time'].map(h => (
                                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--muted)', fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {board.map((e, i) => {
                                const isMe = user && e.email === user.email
                                return (
                                    <tr key={i}
                                        style={{
                                            borderBottom: '1px solid var(--border)',
                                            background: isMe ? 'rgba(255, 77, 77, 0.05)' : 'transparent',
                                        }}
                                        onMouseEnter={el => el.currentTarget.style.background = isMe ? 'rgba(255, 77, 77, 0.08)' : 'var(--bg2)'}
                                        onMouseLeave={el => el.currentTarget.style.background = isMe ? 'rgba(255, 77, 77, 0.05)' : 'transparent'}
                                    >
                                        <td style={{ padding: '14px 16px' }}>
                                            {i < 3
                                                ? <span style={{ fontSize: '1.2rem' }}>{MEDAL[i]}</span>
                                                : <span style={{ fontFamily: "'Bebas Neue'", fontSize: '1.1rem', color: 'var(--muted)' }}>#{i + 1}</span>
                                            }
                                        </td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{
                                                    width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                                                    background: `linear-gradient(135deg, var(--accent), var(--accent2))`,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    fontSize: '0.72rem', fontWeight: 800, color: '#070910',
                                                }}>
                                                    {e.nickname?.[0]?.toUpperCase()}
                                                </div>
                                                <span style={{ fontWeight: 600 }}>{e.nickname}</span>
                                                {isMe && <span style={{
                                                    background: 'var(--accent)', color: '#070910',
                                                    fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 800,
                                                }}>YOU</span>}
                                            </div>
                                        </td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <SubjectIcon subject={e.subject} size={16} />
                                                <span style={{ fontSize: '0.85rem' }}>{e.subject}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--accent)' }}>
                                            {e.score}/{e.total}
                                        </td>
                                        <td style={{ padding: '14px 16px', fontWeight: 700, color: e.pct >= 70 ? 'var(--success)' : e.pct >= 50 ? 'var(--warning)' : 'var(--danger)' }}>
                                            {e.pct}%
                                        </td>
                                        <td style={{ padding: '14px 16px', color: 'var(--muted)', fontSize: '0.88rem' }}>
                                            {e.time_taken}s
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}