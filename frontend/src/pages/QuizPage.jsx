import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { fetchQuestions, submitScore } from '../api/quiz'
import Timer from '../components/Timer'
import QuitModal from '../components/QuitModal'
import Confetti from '../components/Confetti'
import SubjectIcon from '../components/icons/SubjectIcons'
import { useQuiz } from "../hooks/useQuiz"

const TIME_PER_Q = 20

export default function QuizPage() {
    const { domain, subject } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()

    const [questions, setQuestions] = useState([])
    const [loading, setLoading] = useState(true)
    const [loadMsg, setLoadMsg] = useState('Loading questions...')
    const [ready, setReady] = useState(false)
    const [showQuit, setShowQuit] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState(null)

    const quiz = useQuiz(questions, TIME_PER_Q)

    const displaySubject = subject
        ? subject.charAt(0).toUpperCase() + subject.slice(1)
        : 'Quiz'

    // Loading messages
    useEffect(() => {
        const msgs = [
            'Loading questions...',
            'Preparing challenge...',
            'Almost ready...'
        ]
        let i = 0
        const t = setInterval(() => {
            i = (i + 1) % msgs.length
            setLoadMsg(msgs[i])
        }, 1500)

        fetchQuestions(domain, subject, 10)
            .then((d) => {
                setQuestions(d?.questions || [])
                setLoading(false)
                clearInterval(t)
            })
            .catch((e) => {
                setError(e.message || 'Failed to load questions')
                setLoading(false)
                clearInterval(t)
            })

        return () => clearInterval(t)
    }, [domain, subject])

    // Auto submit score
    useEffect(() => {
        if (quiz.finished && user && !submitted) {
            setSubmitted(true)
            const dBreakdown = {}
            Object.entries(quiz.diffStats).forEach(([d, s]) => {
                dBreakdown[d] = s
            })

            submitScore({
                nickname: user.nickname,
                email: user.email,
                subject: displaySubject,
                domain,
                score: quiz.score,
                total: questions.length,
                time_taken: quiz.totalTime,
                difficulty_breakdown: dBreakdown,
            })
        }
    }, [quiz.finished])

    // --- Conditional UI ---

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '70vh',
                color: 'white'
            }}>
                <h2>{loadMsg}</h2>
            </div>
        )
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '60px', color: 'white' }}>
                <h2>{error}</h2>
                <button onClick={() => navigate('/')}>Go Home</button>
            </div>
        )
    }

    if (!ready) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '24px',
                background: 'radial-gradient(circle at top, rgba(0,209,255,0.08), transparent 60%)'
            }}>
                <div className="scaleIn" style={{
                    width: '100%',
                    maxWidth: '520px',
                    background: 'var(--bg1)',
                    border: '1px solid var(--border2)',
                    borderRadius: '24px',
                    padding: '40px 32px',
                    textAlign: 'center',
                    boxShadow: '0 0 40px rgba(0,209,255,0.15)',
                    backdropFilter: 'blur(12px)'
                }}>
                    <div className="floating" style={{ marginBottom: '20px' }}>
                        <SubjectIcon subject={displaySubject} size={72} />
                    </div>

                    <h1 style={{ fontSize: '2.4rem', marginBottom: '10px', color: 'var(--text-bold)' }}>
                        {displaySubject} Quiz
                    </h1>

                    <p style={{
                        color: 'var(--muted)',
                        marginBottom: '28px',
                        fontSize: '0.95rem',
                        textTransform: 'capitalize'
                    }}>
                        {domain} • 20 AI-crafted questions • Blue challenge mode 💙
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3,1fr)',
                        gap: '14px',
                        marginBottom: '30px'
                    }}>
                        {[
                            ['20', 'Questions'],
                            [`${TIME_PER_Q}s`, 'Per Q'],
                            ['3', 'Levels']
                        ].map(([val, lbl]) => (
                            <div key={lbl} style={{
                                background: 'var(--bg2)',
                                border: '1px solid var(--border)',
                                borderRadius: '16px',
                                padding: '18px 14px'
                            }}>
                                <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent)' }}>
                                    {val}
                                </div>
                                <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{lbl}</div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => setReady(true)}
                        style={{
                            width: '100%',
                            padding: '16px',
                            borderRadius: '16px',
                            border: 'none',
                            background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
                            color: '#000',
                            fontWeight: '800',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            boxShadow: '0 0 25px rgba(0,209,255,0.35)',
                            transition: '0.3s'
                        }}
                    >
                        🚀 Start Quiz
                    </button>
                </div>
            </div>
        )
    }

    const q = quiz.question
    if (!q) {
        return (
            <div style={{ color: 'white', textAlign: 'center', padding: '60px' }}>
                <h2>No questions available ⚠️</h2>
                <button onClick={() => navigate('/')}>Go Home</button>
            </div>
        )
    }

    if (quiz.finished) {
        const pct = Math.round((quiz.score / questions.length) * 100)
        return (
            <div style={{ color: 'white', textAlign: 'center', padding: '50px' }}>
                {pct >= 70 && <Confetti />}
                <h1>Quiz Complete 🎉</h1>
                <h2>{quiz.score}/{questions.length}</h2>
                <p>{pct}% correct</p>

                <button onClick={() => navigate('/')}>Home</button>
                <button onClick={() => window.location.reload()}>Play Again</button>
            </div>
        )
    }

    // Quiz question view
    return (
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '30px', color: 'white' }}>
            {showQuit && <QuitModal onKeep={() => setShowQuit(false)} onQuit={() => navigate('/')} />}

            <Timer timeLeft={quiz.timeLeft} total={TIME_PER_Q} />

            <h2>{q.question}</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {q.options.map((opt, i) => {
                    const isCorrect = i === q.answer
                    const isSelected = i === quiz.selected
                    const revealed = quiz.selected !== null

                    let border = '1px solid gray'
                    if (revealed) {
                        if (isCorrect) border = '1px solid green'
                        else if (isSelected) border = '1px solid red'
                    }

                    return (
                        <button
                            key={i}
                            onClick={() => quiz.handleAnswer(i)}
                            disabled={revealed}
                            style={{
                                padding: '15px',
                                border,
                                background: '#111',
                                color: 'white',
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                        >
                            {opt}
                        </button>
                    )
                })}
            </div>

            {quiz.showExp && <p style={{ marginTop: '20px' }}>{q.explanation}</p>}
        </div>
    )
}