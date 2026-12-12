import { useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const N = 4
const SOLVED = [...Array(N * N - 1).keys()].map((i) => i + 1).concat(0)

const neighbors = (i) => {
  const r = Math.floor(i / N), c = i % N, out = []
  if (r > 0) out.push(i - N)
  if (r < N - 1) out.push(i + N)
  if (c > 0) out.push(i - 1)
  if (c < N - 1) out.push(i + 1)
  return out
}

// Mélange en faisant des coups valides depuis la position résolue (toujours soluble)
function shuffle() {
  const t = [...SOLVED]
  let blank = t.length - 1, prev = -1
  for (let k = 0; k < 200; k++) {
    const opts = neighbors(blank).filter((n) => n !== prev)
    const n = opts[Math.floor(Math.random() * opts.length)]
    ;[t[blank], t[n]] = [t[n], t[blank]]
    prev = blank
    blank = n
  }
  return t
}

export default function SlidingPuzzle() {
  const [tiles, setTiles] = useState(shuffle)
  const [moves, setMoves] = useState(0)
  const [best, setBest] = useState(() => getBest('taquin'))

  const solved = tiles.every((v, i) => v === SOLVED[i])

  const click = (i) => {
    if (solved) return
    const blank = tiles.indexOf(0)
    if (!neighbors(blank).includes(i)) return
    const t = [...tiles]
    ;[t[blank], t[i]] = [t[i], t[blank]]
    const m = moves + 1
    setTiles(t)
    setMoves(m)
    if (t.every((v, k) => v === SOLVED[k])) setBest(saveBest('taquin', m, true))
  }

  const reset = () => { setTiles(shuffle()); setMoves(0) }

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Coups</small><strong>{moves}</strong></div>
        <div><small>Record</small><strong>{best ?? '—'}</strong></div>
      </div>
      <p className="status">{solved && moves > 0 ? `Résolu en ${moves} coups ! 🎉` : 'Remettez les nombres dans l\'ordre de 1 à 15'}</p>
      <div className="puzzle">
        {tiles.map((v, i) => (
          <button
            key={v}
            className={`puzzle-tile ${v === 0 ? 'blank' : ''} ${v === i + 1 ? 'ok' : ''}`}
            style={{ gridRow: Math.floor(i / N) + 1, gridColumn: (i % N) + 1 }}
            onClick={() => click(i)}
            disabled={v === 0}
            aria-label={v ? `Tuile ${v}` : 'Case vide'}
          >
            {v || ''}
          </button>
        ))}
      </div>
      <button className="btn btn-primary" onClick={reset}>Mélanger</button>
    </div>
  )
}
