import { useEffect, useRef, useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const DURATION = 30

export default function WhackAMole() {
  const [mole, setMole] = useState(null)
  const [hit, setHit] = useState(null)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(DURATION)
  const [state, setState] = useState('ready')
  const [best, setBest] = useState(() => getBest('mole'))
  const scoreRef = useRef(0)
  const timeRef = useRef(DURATION)
  timeRef.current = time

  useEffect(() => {
    if (state !== 'playing') return
    const tick = setInterval(() => setTime((t) => t - 1), 1000)
    return () => clearInterval(tick)
  }, [state])

  useEffect(() => {
    if (state === 'playing' && time <= 0) {
      setState('over')
      setMole(null)
      setBest(saveBest('mole', scoreRef.current))
    }
  }, [time, state])

  // La taupe change de trou, de plus en plus vite
  useEffect(() => {
    if (state !== 'playing') return
    const speed = Math.max(450, 900 - (DURATION - timeRef.current) * 15)
    const t = setTimeout(() => {
      setMole((m) => {
        let n
        do { n = Math.floor(Math.random() * 9) } while (n === m)
        return n
      })
    }, speed)
    return () => clearTimeout(t)
  }, [state, mole])

  const whack = (i) => {
    if (state !== 'playing' || i !== mole) return
    scoreRef.current += 1
    setScore(scoreRef.current)
    setHit(i)
    setMole(null)
    setTimeout(() => setHit(null), 200)
  }

  const start = () => {
    scoreRef.current = 0
    setScore(0)
    setTime(DURATION)
    setState('playing')
    setMole(Math.floor(Math.random() * 9))
  }

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Score</small><strong>{score}</strong></div>
        <div><small>Temps</small><strong>{time}s</strong></div>
        <div><small>Record</small><strong>{best ?? 0}</strong></div>
      </div>
      <p className="status">
        {state === 'ready' && 'Tapez sur la taupe le plus de fois possible en 30 secondes'}
        {state === 'playing' && 'Vite, tapez-la ! 🔨'}
        {state === 'over' && `Temps écoulé ! Score : ${score}`}
      </p>
      <div className="mole-board">
        {Array.from({ length: 9 }, (_, i) => (
          <button key={i} className={`mole-hole ${mole === i ? 'up' : ''} ${hit === i ? 'hit' : ''}`} onClick={() => whack(i)} aria-label={`Trou ${i + 1}`}>
            <span className="mole">{hit === i ? '💫' : '🐹'}</span>
          </button>
        ))}
      </div>
      {state !== 'playing' && (
        <button className="btn btn-primary" onClick={start}>{state === 'over' ? 'Rejouer' : 'Commencer'}</button>
      )}
    </div>
  )
}
