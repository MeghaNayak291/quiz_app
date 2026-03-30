import { useEffect } from 'react'

export default function Timer({ timeLeft, total }) {
    const pct = (timeLeft / total) * 100
    const color = timeLeft <= 5 ? 'var(--danger)' : timeLeft <= 10 ? 'var(--warning)' : 'var(--accent)'

    return (
        <div style={{ position: 'relative', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="48" height="48" viewBox="0 0 48 48" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                    cx="24" cy="24" r="20"
                    fill="none" stroke="var(--bg3)" strokeWidth="3"
                />
                <circle
                    cx="24" cy="24" r="20"
                    fill="none" stroke={color} strokeWidth="3"
                    strokeDasharray="125.6"
                    strokeDashoffset={125.6 - (125.6 * pct) / 100}
                    style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s' }}
                />
            </svg>
            <span style={{ position: 'absolute', fontSize: '0.85rem', fontWeight: 800, color: timeLeft <= 5 ? 'var(--danger)' : 'var(--text)' }}>
                {timeLeft}
            </span>
        </div>
    )
}
