import ReactConfetti from 'react-confetti'
import { useState, useEffect } from 'react'

export default function Confetti() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const fn = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])
  return (
    <ReactConfetti
      width={size.w} height={size.h}
      recycle={false} numberOfPieces={400}
      gravity={0.15}
      colors={['#00ffc8','#0099ff','#ff4d6d','#ffb703','#7c3aed','#00e676']}
    />
  )
}