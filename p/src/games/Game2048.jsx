import { useCallback, useEffect, useRef, useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const N = 4

function addTile(grid) {
  const empties = []
  grid.forEach((row, r) => row.forEach((v, c) => { if (!v) empties.push([r, c]) }))
  if (!empties.length) return grid
  const [r, c] = empties[Math.floor(Math.random() * empties.length)]
  const g = grid.map((row) => [...row])
  g[r][c] = Math.random() < 0.9 ? 2 : 4
  return g
}

const start = () => addTile(addTile(Array.from({ length: N }, () => Array(N).fill(0))))

// Fait glisser une ligne vers la gauche et fusionne
function slideRow(row) {
  const vals = row.filter(Boolean)
  const out = []
  let gained = 0
  for (let i = 0; i < vals.length; i++) {
    if (vals[i] === vals[i + 1]) {
      out.push(vals[i] * 2)
      gained += vals[i] * 2
      i++
    } else out.push(vals[i])
  }
  while (out.length < N) out.push(0)
  return { row: out, gained }
}

const rotate = (g) => g[0].map((_, c) => g.map((row) => row[c]).reverse()) // 90° horaire

function move(grid, dir) {
  // dir : 0 gauche, 1 haut, 2 droite, 3 bas — on tourne pour ramener à "gauche"
  const turns = { 0: 0, 1: 3, 2: 2, 3: 1 }[dir]
  let g = grid
  for (let i = 0; i < turns; i++) g = rotate(g)
  let gained = 0
  g = g.map((row) => { const s = slideRow(row); gained += s.gained; return s.row })
  for (let i = 0; i < (4 - turns) % 4; i++) g = rotate(g)
  const moved = JSON.stringify(g) !== JSON.stringify(grid)
  return { grid: g, gained, moved }
}

const canMove = (g) => [0, 1, 2, 3].some((d) => move(g, d).moved)

export default function Game2048() {
  const [grid, setGrid] = useState(start)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => getBest('2048'))
  const touch = useRef(null)

  const won = grid.some((row) => row.includes(2048))
  const lost = !canMove(grid)

  const doMove = useCallback((dir) => {
    setGrid((g) => {
      const res = move(g, dir)
      if (!res.moved) return g
      if (res.gained) setScore((s) => s + res.gained)
      return addTile(res.grid)
    })
  }, [])

  useEffect(() => {
    if (lost) setBest(saveBest('2048', score))
  }, [lost]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const keys = { ArrowLeft: 0, ArrowUp: 1, ArrowRight: 2, ArrowDown: 3 }
    const onKey = (e) => {
      if (keys[e.key] !== undefined) { e.preventDefault(); doMove(keys[e.key]) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [doMove])

  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = [t.clientX, t.clientY] }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current[0], dy = t.clientY - touch.current[1]
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 30) {
      doMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 2 : 0) : (dy > 0 ? 3 : 1))
    }
    touch.current = null
  }

  const reset = () => {
    setBest(saveBest('2048', score))
    setGrid(start())
    setScore(0)
  }

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Score</small><strong>{score}</strong></div>
        <div><small>Record</small><strong>{Math.max(best ?? 0, lost ? score : 0)}</strong></div>
      </div>
      <p className="status">
        {lost ? 'Plus de coups possibles !' : won ? 'Bravo, 2048 atteint ! Continuez 🎉' : 'Flèches ou glisser pour fusionner les tuiles'}
      </p>
      <div className="g2048" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {grid.flat().map((v, i) => (
          <div key={i} className={`g2048-tile ${v ? `t${Math.min(v, 4096)}` : ''}`}>{v || ''}</div>
        ))}
      </div>
      <div className="pad">
        <button onClick={() => doMove(1)} aria-label="Haut">▲</button>
        <div>
          <button onClick={() => doMove(0)} aria-label="Gauche">◀</button>
          <button onClick={() => doMove(3)} aria-label="Bas">▼</button>
          <button onClick={() => doMove(2)} aria-label="Droite">▶</button>
        </div>
      </div>
      <button className="btn btn-primary" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
