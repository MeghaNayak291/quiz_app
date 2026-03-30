import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { sendOTP, verifyOTP } from '../api/quiz'

export default function AuthPage() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [step, setStep] = useState(0)
    const [email, setEmail] = useState('')
    const [otp, setOtp] = useState('')
    const [nickname, setNickname] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [demoOtp, setDemoOtp] = useState('')

    const input = {
        width: '100%', padding: '13px 16px',
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)', color: 'var(--text)',
        fontSize: '1rem', outline: 'none',
        transition: 'border-color 0.2s',
    }

    const btn = (disabled) => ({
        width: '100%', padding: '13px',
        background: disabled ? 'var(--bg3)' : 'var(--accent)',
        color: disabled ? 'var(--muted)' : '#070910',
        border: 'none', borderRadius: 'var(--radius-sm)',
        fontSize: '0.95rem', fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s',
        boxShadow: disabled ? 'none' : '0 0 20px rgba(255, 77, 77, 0.25)',
    })

    const go = async (fn) => {
        setLoading(true); setError('')
        try { await fn() } catch (e) { setError(e.message) }
        setLoading(false)
    }

    const steps = [
        {
            title: 'Enter your email',
            sub: 'We\'ll send a 4-digit verification code',
            content: <>
                <label style={{ color: 'var(--muted)', fontSize: '0.82rem', display: 'block', marginBottom: '8px' }}>Email address</label>
                <input style={input} type="email" placeholder="you@example.com" value={email}
                    onChange={e => setEmail(e.target.value)}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    onKeyDown={e => e.key === 'Enter' && go(async () => {
                        if (!email.includes('@')) throw new Error('Enter a valid email')
                        const res = await sendOTP(email)
                        setDemoOtp(res.demo_otp || '')
                        setStep(1)
                    })}
                />
                <button style={btn(loading)} disabled={loading} onClick={() => go(async () => {
                    if (!email.includes('@')) throw new Error('Enter a valid email')
                    const res = await sendOTP(email)
                    setDemoOtp(res.demo_otp || '')
                    setStep(1)
                })}>
                    {loading ? 'Sending...' : 'Send Code →'}
                </button>
            </>
        },
        {
            title: 'Enter the code',
            sub: `Sent to ${email}`,
            content: <>
                <label style={{ color: 'var(--muted)', fontSize: '0.82rem', display: 'block', marginBottom: '8px' }}>
                    Verification code
                    {demoOtp && <span style={{ color: 'var(--accent)', marginLeft: '8px', fontSize: '0.78rem' }}>(Demo: {demoOtp})</span>}
                </label>
                <input style={{ ...input, textAlign: 'center', fontSize: '2rem', letterSpacing: '12px', fontFamily: "'Bebas Neue'" }}
                    type="text" placeholder="····" maxLength={4}
                    value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    onKeyDown={e => e.key === 'Enter' && go(async () => {
                        if (otp.length !== 4) throw new Error('Enter the 4-digit code')
                        await verifyOTP(email, otp, 'temp')
                        setStep(2)
                    })}
                />
                <button style={btn(loading || otp.length !== 4)} disabled={loading || otp.length !== 4}
                    onClick={() => go(async () => {
                        if (otp.length !== 4) throw new Error('Enter the 4-digit code')
                        await verifyOTP(email, otp, 'temp')
                        setStep(2)
                    })}>
                    {loading ? 'Verifying...' : 'Verify →'}
                </button>
                <button onClick={() => { setStep(0); setOtp(''); setError('') }} style={{
                    background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '0.85rem', marginTop: '4px'
                }}>← Change email</button>
            </>
        },
        {
            title: 'Choose a nickname',
            sub: 'This is how you\'ll appear on the leaderboard',
            content: <>
                <label style={{ color: 'var(--muted)', fontSize: '0.82rem', display: 'block', marginBottom: '8px' }}>Nickname</label>
                <input style={input} type="text" placeholder="QuizMaster99" value={nickname}
                    onChange={e => setNickname(e.target.value)}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    onKeyDown={e => e.key === 'Enter' && (() => {
                        if (nickname.trim().length < 2) { setError('Nickname must be at least 2 characters'); return }
                        login({ email, nickname: nickname.trim() }); navigate('/')
                    })()}
                />
                <button style={btn(false)} onClick={() => {
                    if (nickname.trim().length < 2) { setError('Nickname must be at least 2 characters'); return }
                    login({ email, nickname: nickname.trim() }); navigate('/')
                }}>Let's Go 🚀</button>
            </>
        }
    ]

    const current = steps[step]

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '85vh', padding: '20px' }}>
            <div className="scaleIn" style={{ width: '100%', maxWidth: '400px' }}>
                {/* Logo mark */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" style={{ margin: '0 auto 12px', display: 'block' }}>
                        <polygon points="20,2 38,12 38,32 20,42 2,32 2,12" fill="none" stroke="#ff4d4d" strokeWidth="1.5" />
                        <polygon points="20,9 31,15 31,27 20,33 9,27 9,15" fill="rgba(255, 77, 77, 0.08)" stroke="#ff4d4d" strokeWidth="1" />
                        <circle cx="20" cy="21" r="4" fill="#ff4d4d" />
                    </svg>
                    <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: '1.8rem', letterSpacing: '3px', color: 'var(--accent)' }}>QUIZIFY</h2>
                </div>

                <div className="glass" style={{ padding: '36px' }}>
                    {/* Step indicators */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '28px' }}>
                        {steps.map((_, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                                <div style={{
                                    width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                                    background: i < step ? 'var(--accent)' : i === step ? 'rgba(255, 77, 77, 0.1)' : 'var(--bg3)',
                                    border: `2px solid ${i <= step ? 'var(--accent)' : 'var(--border)'}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '0.72rem', fontWeight: 800,
                                    color: i < step ? '#070910' : i === step ? 'var(--accent)' : 'var(--muted)',
                                    transition: 'all 0.3s',
                                }}>
                                    {i < step ? '✓' : i + 1}
                                </div>
                                {i < 2 && <div style={{ width: '32px', height: '2px', background: i < step ? 'var(--accent)' : 'var(--border)', transition: 'background 0.3s' }} />}
                            </div>
                        ))}
                    </div>

                    <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{current.title}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '24px' }}>{current.sub}</p>

                    {error && (
                        <div style={{
                            background: 'rgba(255,77,109,0.08)', border: '1px solid rgba(255,77,109,0.3)',
                            borderRadius: 'var(--radius-sm)', padding: '10px 14px',
                            color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '16px',
                        }}>{error}</div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {current.content}
                    </div>
                </div>
            </div>
        </div>
    )
}