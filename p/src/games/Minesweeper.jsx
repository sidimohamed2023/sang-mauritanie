import { useEffect, useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const SIZE = 9
const MINES = 10

const blank = () => Array.from({ length: SIZE * SIZE }, () => ({ mine: false, open: false, flag: false, n: 0 }))
const neighbors = (i) => {
  const r = Math.floor(i / SIZE), c = i % SIZE, out = []
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    const rr = r + dr, cc = c + dc
    if ((dr || dc) && rr >= 0 && rr < SIZE && cc >= 0 && cc < SIZE) out.push(rr * SIZE + cc)
  }
  return out
}

// Place les mines en évitant la première case cliquée et ses voisines
function plant(safe) {
  const cells = blank()
  const forbidden = new Set([safe, ...neighbors(safe)])
  let placed = 0
  while (placed < MINES) {
    const i = Math.floor(Math.random() * cells.length)
    if (!cells[i].mine && !forbidden.has(i)) { cells[i].mine = true; placed++ }
  }
  cells.forEach((cell, i) => { cell.n = neighbors(i).filter((j) => cells[j].mine).length })
  return cells
}

function reveal(cells, i) {
  const out = cells.map((c) => ({ ...c }))
  const stack = [i]
  while (stack.length) {
    const k = stack.pop()
    if (out[k].open || out[k].flag) continue
    out[k].open = true
    if (out[k].n === 0 && !out[k].mine) stack.push(...neighbors(k))
  }
  return out
}

export default function Minesweeper() {
  const [cells, setCells] = useState(blank)
  const [state, setState] = useState('ready') // ready | playing | won | lost
  const [flagMode, setFlagMode] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [best, setBest] = useState(() => getBest('mines'))

  useEffect(() => {
    if (state !== 'playing') return
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [state])

  const toggleFlag = (i) => {
    if (state === 'won' || state === 'lost' || cells[i].open) return
    setCells((cs) => cs.map((c, k) => (k === i ? { ...c, flag: !c.flag } : c)))
  }

  const open = (i) => {
    if (state === 'won' || state === 'lost') return
    if (flagMode) return toggleFlag(i)
    let cs = cells
    if (state === 'ready') { cs = plant(i); setState('playing') }
    if (cs[i].flag || cs[i].open) return
    if (cs[i].mine) {
      setCells(cs.map((c) => (c.mine ? { ...c, open: true } : c)))
      setState('lost')
      return
    }
    const next = reveal(cs, i)
    setCells(next)
    if (next.filter((c) => !c.open).length === MINES) {
      setState('won')
      setBest(saveBest('mines', seconds, true))
    }
  }

  const reset = () => { setCells(blank()); setState('ready'); setSeconds(0); setFlagMode(false) }
  const flags = cells.filter((c) => c.flag).length

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Mines</small><strong>{MINES - flags}</strong></div>
        <div><small>Temps</small><strong>{seconds}s</strong></div>
        <div><small>Record</small><strong>{best != null ? `${best}s` : '—'}</strong></div>
      </div>
      <p className="status">
        {state === 'lost' ? 'Boum ! Vous avez touché une mine 💥' : state === 'won' ? `Gagné en ${seconds} s ! 🎉` : 'Ouvrez toutes les cases sans mine'}
      </p>
      <div className="segmented">
        <button className={!flagMode ? 'active' : ''} onClick={() => setFlagMode(false)}>⛏ Creuser</button>
        <button className={flagMode ? 'active' : ''} onClick={() => setFlagMode(true)}>🚩 Drapeau</button>
      </div>
      <div className="mines-board" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
        {cells.map((c, i) => (
          <button
            key={i}
            className={`mine-cell ${c.open ? 'open' : ''} ${c.open && c.mine ? 'boom' : ''} n${c.n}`}
            onClick={() => open(i)}
            onContextMenu={(e) => { e.preventDefault(); toggleFlag(i) }}
            aria-label={`Case ${i + 1}`}
          >
            {c.open ? (c.mine ? '💣' : c.n || '') : c.flag ? '🚩' : ''}
          </button>
        ))}
      </div>
      <p className="hint">Astuce : clic droit pour poser un drapeau sur ordinateur.</p>
      <button className="btn btn-primary" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
