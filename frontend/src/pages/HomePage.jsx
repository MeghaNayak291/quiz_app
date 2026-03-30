import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import SubjectIcon from '../components/icons/SubjectIcons'
import { fetchDomains } from '../api/quiz'

const DOMAIN_META = {
    programming: {
        label: 'Programming', color: '#ff4d4d', bg: 'rgba(255, 77, 77, 0.06)',
        icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7 6L2 11l5 5M15 6l5 5-5 5M13 4l-4 14" stroke="#ff4d4d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    },
    science: {
        label: 'Science', color: '#ff7675', bg: 'rgba(255, 118, 117, 0.06)',
        icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M8 3h6v7l4 8H4l4-8V3z" stroke="#ff7675" strokeWidth="1.5" strokeLinejoin="round" fill="none" /><line x1="7" y1="3" x2="15" y2="3" stroke="#ff7675" strokeWidth="1.5" strokeLinecap="round" /></svg>
    },
    maths: {
        label: 'Maths', color: '#ee5253', bg: 'rgba(238, 82, 83, 0.06)',
        icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 11h14M11 4v14M6 6l10 10M16 6L6 16" stroke="#ee5253" strokeWidth="1.5" strokeLinecap="round" /></svg>
    },
    business: {
        label: 'Business', color: '#fab1a0', bg: 'rgba(250, 177, 160, 0.06)',
        icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M3 17l4-5 4 2 4-6 4 2" stroke="#fab1a0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
    },
    social: {
        label: 'Social', color: '#e84393', bg: 'rgba(232, 67, 147, 0.06)',
        icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="7" r="3" stroke="#e84393" strokeWidth="1.5" fill="none" /><path d="M5 19c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#e84393" strokeWidth="1.5" strokeLinecap="round" fill="none" /></svg>
    },
    fun: {
        label: 'Fun & Trivia', color: '#ff4d4d', bg: 'rgba(255, 77, 77, 0.06)',
        icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><polygon points="11,2 14,8 20,9 15.5,14 17,20 11,17 5,20 6.5,14 2,9 8,8" stroke="#ff4d4d" strokeWidth="1.5" strokeLinejoin="round" fill="none" /></svg>
    },
}

export default function HomePage() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [domains, setDomains] = useState({})
    const [active, setActive] = useState(null)
    const [hoveredDomain, setHoveredDomain] = useState(null)

    useEffect(() => {
        fetchDomains().then(setDomains).catch(() => {
            setDomains({
                programming: ['Python', 'JavaScript', 'React', 'SQL', 'Git'],
                science: ['Physics', 'Chemistry', 'Biology', 'Astronomy', 'Neuroscience'],
                maths: ['Algebra', 'Geometry', 'Statistics', 'Calculus', 'Number Theory'],
                business: ['Marketing', 'Finance', 'Entrepreneurship', 'Economics', 'Leadership'],
                social: ['History', 'Geography', 'Psychology', 'Philosophy', 'Sociology'],
                fun: ['Movies', 'Music', 'Sports', 'Gaming', 'Technology'],
            })
        })
    }, [])

    const meta = (d) => DOMAIN_META[d] || { label: d, color: 'var(--accent)', bg: 'var(--glow)' }

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 20px' }}>
            {/* Hero */}
            <div className="fadeUp" style={{ textAlign: 'center', marginBottom: '60px' }}>
                <div style={{
                    display: 'inline-block', background: 'rgba(0,255,200,0.08)',
                    border: '1px solid rgba(0,255,200,0.2)', borderRadius: '20px',
                    padding: '6px 16px', fontSize: '0.82rem', fontWeight: 600,
                    color: 'var(--accent)', marginBottom: '20px', letterSpacing: '1px',
                    textTransform: 'uppercase',
                }}>
                    AI-Powered Questions · Real-time Leaderboard
                </div>
                <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4rem)', marginBottom: '16px', lineHeight: 1.1 }}>
                    Level Up Your<br />
                    <span style={{ color: 'var(--accent)', textShadow: '0 0 40px rgba(0,255,200,0.3)' }}>
                        Knowledge
                    </span>
                </h1>
                <p style={{ color: 'var(--muted)', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto 24px' }}>
                    20 AI-generated questions per subject. Compete globally. Track your growth.
                </p>
                {!user && (
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        background: 'rgba(255,183,3,0.08)', border: '1px solid rgba(255,183,3,0.25)',
                        borderRadius: '10px', padding: '8px 16px', fontSize: '0.85rem', color: 'var(--warning)',
                    }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 1l1.8 3.6L14 5.6l-3 2.9.7 4.1L8 10.6l-3.7 1.9.7-4.1L2 5.6l4.2-.9L8 1z" fill="#ffb703" />
                        </svg>
                        Sign in to save scores and appear on the global leaderboard
                    </div>
                )}
            </div>

            {/* Domain Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
                gap: '14px', marginBottom: '32px',
            }}>
                {Object.keys(domains).map((domain, i) => {
                    const m = meta(domain)
                    const isActive = active === domain
                    return (
                        <div
                            key={domain}
                            className="fadeUp"
                            onClick={() => setActive(isActive ? null : domain)}
                            onMouseEnter={() => setHoveredDomain(domain)}
                            onMouseLeave={() => setHoveredDomain(null)}
                            style={{
                                animationDelay: `${i * 0.07}s`,
                                background: isActive ? m.bg : hoveredDomain === domain ? 'rgba(255,255,255,0.03)' : 'var(--bg2)',
                                border: `1px solid ${isActive ? m.color : 'var(--border)'}`,
                                borderRadius: 'var(--radius)', padding: '20px 16px',
                                cursor: 'pointer', textAlign: 'center',
                                transition: 'all 0.25s cubic-bezier(.16,1,.3,1)',
                                transform: isActive ? 'translateY(-2px)' : 'none',
                                boxShadow: isActive ? `0 8px 30px ${m.color}20` : 'none',
                            }}
                        >
                            <div style={{
                                width: '44px', height: '44px', margin: '0 auto 12px',
                                background: isActive ? `${m.color}15` : 'var(--bg3)',
                                border: `1px solid ${isActive ? m.color : 'var(--border)'}`,
                                borderRadius: '12px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                transition: 'all 0.25s',
                            }}>
                                {m.icon}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: isActive ? m.color : 'var(--text)', marginBottom: '4px' }}>
                                {m.label}
                            </div>
                            <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                                {domains[domain]?.length} subjects
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Subject Row */}
            {active && (
                <div className="scaleIn" style={{
                    background: 'var(--bg1)', border: `1px solid ${meta(active).color}30`,
                    borderRadius: 'var(--radius)', padding: '28px',
                    boxShadow: `0 0 40px ${meta(active).color}08`,
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                        {meta(active).icon}
                        <h3 style={{ color: meta(active).color, textTransform: 'capitalize', fontSize: '1.1rem' }}>
                            {meta(active).label}
                        </h3>
                        <span style={{ color: 'var(--muted)', fontSize: '0.82rem', marginLeft: '4px' }}>
                            — pick a subject to start
                        </span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
                        {domains[active]?.map(subject => (
                            <button
                                key={subject}
                                onClick={() => navigate(`/quiz/${active}/${subject.toLowerCase()}`)}
                                style={{
                                    flexShrink: 0, background: 'var(--bg2)',
                                    border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                                    padding: '20px 16px', cursor: 'pointer', textAlign: 'center',
                                    minWidth: '110px', transition: 'all 0.2s',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = meta(active).color
                                    e.currentTarget.style.background = meta(active).bg
                                    e.currentTarget.style.transform = 'translateY(-4px)'
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = 'var(--border)'
                                    e.currentTarget.style.background = 'var(--bg2)'
                                    e.currentTarget.style.transform = 'translateY(0)'
                                }}
                            >
                                <SubjectIcon subject={subject} size={36} />
                                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap' }}>
                                    {subject}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}