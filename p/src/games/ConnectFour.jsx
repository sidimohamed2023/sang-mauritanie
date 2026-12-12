import { useEffect, useState } from 'react'

const COLS = 7
const ROWS = 6
const empty = () => Array.from({ length: ROWS }, () => Array(COLS).fill(null))

function drop(board, col, p) {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (!board[r][col]) {
      const b = board.map((row) => [...row])
      b[r][col] = p
      return b
    }
  }
  return null
}

function winner(b) {
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]]
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = b[r][c]
      if (!p) continue
      for (const [dr, dc] of dirs) {
        const cells = [[r, c]]
        for (let k = 1; k < 4; k++) {
          const rr = r + dr * k, cc = c + dc * k
          if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS || b[rr][cc] !== p) break
          cells.push([rr, cc])
        }
        if (cells.length === 4) return { player: p, cells }
      }
    }
  }
  return null
}

// IA : gagner, sinon bloquer, sinon éviter d'offrir la victoire, préférer le centre
function aiCol(b) {
  const valid = [...Array(COLS).keys()].filter((c) => !b[0][c])
  for (const p of ['J', 'R']) {
    for (const c of valid) if (winner(drop(b, c, p))?.player === p) return c
  }
  const safe = valid.filter((c) => {
    const nb = drop(b, c, 'J')
    return !valid.some((c2) => nb[0][c2] === null && winner(drop(nb, c2, 'R'))?.player === 'R')
  })
  const pool = safe.length ? safe : valid
  return pool.sort((a, z) => Math.abs(a - 3) - Math.abs(z - 3) || Math.random() - 0.5)[0]
}

export default function ConnectFour() {
  const [board, setBoard] = useState(empty)
  const [red, setRed] = useState(true) // R = joueur (rouge), J = jaune
  const [mode, setMode] = useState('ai')
  const [hover, setHover] = useState(null)

  const win = winner(board)
  const full = board[0].every(Boolean)
  const over = Boolean(win) || full

  useEffect(() => {
    if (mode !== 'ai' || red || over) return
    const t = setTimeout(() => {
      setBoard((b) => drop(b, aiCol(b), 'J'))
      setRed(true)
    }, 500)
    return () => clearTimeout(t)
  }, [board, red, mode, over])

  const play = (c) => {
    if (over || (mode === 'ai' && !red)) return
    const nb = drop(board, c, red ? 'R' : 'J')
    if (!nb) return
    setBoard(nb)
    setRed(!red)
  }

  const reset = () => { setBoard(empty()); setRed(true) }
  const isWin = (r, c) => win?.cells.some(([a, b]) => a === r && b === c)

  const status = win
    ? win.player === 'R' ? (mode === 'ai' ? 'Vous avez gagné ! 🎉' : 'Rouge gagne ! 🎉') : (mode === 'ai' ? 'L\'ordinateur gagne' : 'Jaune gagne ! 🎉')
    : full ? 'Match nul 🤝'
      : red ? (mode === 'ai' ? 'À vous (rouge)' : 'Au tour de Rouge') : (mode === 'ai' ? 'L\'ordinateur réfléchit…' : 'Au tour de Jaune')

  return (
    <div className="game">
      <div className="segmented">
        <button className={mode === 'ai' ? 'active' : ''} onClick={() => { setMode('ai'); reset() }}>Contre l'ordinateur</button>
        <button className={mode === '2p' ? 'active' : ''} onClick={() => { setMode('2p'); reset() }}>2 joueurs</button>
      </div>
      <p className="status">{status}</p>
      <div className="c4-board" onMouseLeave={() => setHover(null)}>
        {board.map((row, r) => row.map((v, c) => (
          <button
            key={`${r}-${c}`}
            className={`c4-cell ${hover === c && !over ? 'hover' : ''}`}
            onClick={() => play(c)}
            onMouseEnter={() => setHover(c)}
            aria-label={`Colonne ${c + 1}`}
          >
            <span className={`c4-disc ${v === 'R' ? 'red' : v === 'J' ? 'yellow' : ''} ${isWin(r, c) ? 'win' : ''}`} />
          </button>
        )))}
      </div>
      <button className="btn btn-primary" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
