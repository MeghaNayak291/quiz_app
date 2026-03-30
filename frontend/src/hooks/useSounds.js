import { useState, useCallback } from 'react'

export function useSounds() {
    const [muted, setMuted] = useState(false)

    const play = useCallback((src) => {
        if (muted) return
        const audio = new Audio(src)
        audio.play().catch(() => { })
    }, [muted])

    const playCorrect = () => play('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3')
    const playWrong = () => play('https://assets.mixkit.co/active_storage/sfx/2001/2001-preview.mp3')
    const playTick = () => play('https://assets.mixkit.co/active_storage/sfx/2002/2002-preview.mp3')
    const playFinish = () => play('https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3')

    return { muted, toggleMute: () => setMuted(!muted), playCorrect, playWrong, playTick, playFinish }
}
