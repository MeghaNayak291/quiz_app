export default function QuitModal({ onKeep, onQuit }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 999, padding: '20px',
    }}>
      <div className="scaleIn glass" style={{ padding: '40px', textAlign: 'center', maxWidth: '380px', width: '100%' }}>
        <div style={{
          width: '56px', height: '56px', margin: '0 auto 20px',
          background: 'rgba(255,77,109,0.1)', border: '1px solid var(--danger)',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 9v4M12 17h.01" stroke="#ff4d6d" strokeWidth="2" strokeLinecap="round"/>
            <path d="M10.3 4L2 20h20L13.7 4a2 2 0 00-3.4 0z" stroke="#ff4d6d" strokeWidth="1.5" fill="none"/>
          </svg>
        </div>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Quit the quiz?</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '28px', fontSize: '0.92rem' }}>
          Your current progress won't be saved to the leaderboard.
        </p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={onKeep} style={{
            flex: 1, padding: '12px',
            background: 'var(--accent)', color: '#070910',
            border: 'none', borderRadius: 'var(--radius-sm)',
            fontWeight: 700, fontSize: '0.95rem',
          }}>Keep Playing</button>
          <button onClick={onQuit} style={{
            flex: 1, padding: '12px',
            background: 'rgba(255,77,109,0.1)',
            border: '1px solid var(--danger)',
            color: 'var(--danger)', borderRadius: 'var(--radius-sm)',
            fontWeight: 600, fontSize: '0.95rem',
          }}>Yes, Quit</button>
        </div>
      </div>
    </div>
  )
}