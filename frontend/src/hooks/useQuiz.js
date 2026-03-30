import { useState, useEffect, useCallback, useRef } from "react"

export function useQuiz(questions, timePerQ = 20) {
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showExp, setShowExp] = useState(false)
  const [finished, setFinished] = useState(false)
  const [timeLeft, setTimeLeft] = useState(timePerQ)

  const timerRef = useRef(null)

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }

  useEffect(() => {
    if (!questions.length || finished || selected !== null) return

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer()
          handleAnswer(null)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return clearTimer
  }, [current, finished, selected, questions])

  useEffect(() => {
    setTimeLeft(timePerQ)
    setSelected(null)
    setShowExp(false)
  }, [current, timePerQ])

  const handleAnswer = useCallback(
    (index) => {
      if (selected !== null || finished) return

      clearTimer()
      const q = questions[current]
      if (!q) return

      setSelected(index)
      setShowExp(true)

      setTimeout(() => {
        if (current + 1 >= questions.length) {
          setFinished(true)
        } else {
          setCurrent((prev) => prev + 1)
        }
      }, 1500)
    },
    [current, questions, selected, finished]
  )

  return {
    current,
    score,
    selected,
    showExp,
    finished,
    timeLeft,
    handleAnswer,
    question: questions[current] || null,
    progress: questions.length ? (current / questions.length) * 100 : 0,
  }
}