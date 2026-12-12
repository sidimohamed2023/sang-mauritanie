import { useEffect, useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const EMOJIS = ['🍎', '🚀', '🎸', '🐱', '⚽', '🌙', '🍕', '🎈']

function newDeck() {
  return [...EMOJIS, ...EMOJIS]
    .map((e, i) => ({ id: i, emoji: e, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
}

export default function Memory() {
  const [deck, setDeck] = useState(newDeck)
  const [open, setOpen] = useState([]) // indices retournés (max 2)
  const [found, setFound] = useState([]) // emojis trouvés
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [started, setStarted] = useState(false)
  const [best, setBest] = useState(() => getBest('memory'))

  const done = found.length === EMOJIS.length

  useEffect(() => {
    if (!started || done) return
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [started, done])

  useEffect(() => {
    if (done) setBest(saveBest('memory', moves, true))
  }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (open.length !== 2) return
    const [a, b] = open
    if (deck[a].emoji === deck[b].emoji) {
      setFound((f) => [...f, deck[a].emoji])
      setOpen([])
    } else {
      const t = setTimeout(() => setOpen([]), 800)
      return () => clearTimeout(t)
    }
  }, [open, deck])

  const flip = (i) => {
    if (open.length === 2 || open.includes(i) || found.includes(deck[i].emoji)) return
    if (!started) setStarted(true)
    if (open.length === 1) setMoves((m) => m + 1)
    setOpen((o) => [...o, i])
  }

  const reset = () => {
    setDeck(newDeck())
    setOpen([])
    setFound([])
    setMoves(0)
    setSeconds(0)
    setStarted(false)
  }

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Coups</small><strong>{moves}</strong></div>
        <div><small>Temps</small><strong>{time}</strong></div>
        <div><small>Record</small><strong>{best ?? '—'}</strong></div>
      </div>

      <p className="status">
        {done ? `Bravo ! Terminé en ${moves} coups 🎉` : 'Retrouvez toutes les paires'}
      </p>

      <div className="memory-board">
        {deck.map((card, i) => {
          const visible = open.includes(i) || found.includes(card.emoji)
          return (
            <button
              key={card.id}
              className={`memory-card ${visible ? 'flipped' : ''} ${found.includes(card.emoji) ? 'matched' : ''}`}
              onClick={() => flip(i)}
              aria-label={visible ? card.emoji : 'Carte cachée'}
            >
              <span className="memory-inner">
                <span className="memory-front">?</span>
                <span className="memory-back">{card.emoji}</span>
              </span>
            </button>
          )
        })}
      </div>

      <button className="btn btn-primary" onClick={reset}>Recommencer</button>
    </div>
  )
}
