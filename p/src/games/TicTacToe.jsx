import { useEffect, useState } from 'react'

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function winnerOf(b) {
  for (const [a, c, d] of LINES) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { player: b[a], line: [a, c, d] }
  }
  return null
}

// IA simple : gagner, sinon bloquer, sinon centre, coin, puis au hasard
function aiMove(b) {
  const empty = b.map((v, i) => (v ? null : i)).filter((i) => i !== null)
  for (const p of ['O', 'X']) {
    for (const i of empty) {
      const copy = [...b]
      copy[i] = p
      if (winnerOf(copy)?.player === p) return i
    }
  }
  if (!b[4]) return 4
  const corners = [0, 2, 6, 8].filter((i) => !b[i])
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)]
  return empty[Math.floor(Math.random() * empty.length)]
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [mode, setMode] = useState('ai') // 'ai' ou '2p'
  const [xTurn, setXTurn] = useState(true)
  const [score, setScore] = useState({ X: 0, O: 0, nul: 0 })

  const win = winnerOf(board)
  const full = board.every(Boolean)
  const over = Boolean(win) || full

  // L'ordinateur joue "O"
  useEffect(() => {
    if (mode !== 'ai' || xTurn || over) return
    const t = setTimeout(() => {
      const i = aiMove(board)
      setBoard((b) => b.map((v, k) => (k === i ? 'O' : v)))
      setXTurn(true)
    }, 450)
    return () => clearTimeout(t)
  }, [board, xTurn, mode, over])

  // Mise à jour du score à la fin d'une partie
  useEffect(() => {
    if (win) setScore((s) => ({ ...s, [win.player]: s[win.player] + 1 }))
    else if (full) setScore((s) => ({ ...s, nul: s.nul + 1 }))
  }, [win?.player, full]) // eslint-disable-line react-hooks/exhaustive-deps

  const play = (i) => {
    if (board[i] || over) return
    if (mode === 'ai' && !xTurn) return
    setBoard((b) => b.map((v, k) => (k === i ? (xTurn ? 'X' : 'O') : v)))
    setXTurn(!xTurn)
  }

  const reset = () => {
    setBoard(Array(9).fill(null))
    setXTurn(true)
  }

  const switchMode = (m) => {
    setMode(m)
    setScore({ X: 0, O: 0, nul: 0 })
    reset()
  }

  const nameO = mode === 'ai' ? 'Ordinateur' : 'Joueur O'
  const status = win
    ? win.player === 'X'
      ? mode === 'ai' ? 'Bravo, vous avez gagné ! 🎉' : 'Joueur X gagne ! 🎉'
      : `${nameO} gagne !`
    : full
      ? 'Match nul 🤝'
      : xTurn
        ? mode === 'ai' ? 'À vous de jouer (X)' : 'Au tour de X'
        : mode === 'ai' ? 'L\'ordinateur réfléchit…' : 'Au tour de O'

  return (
    <div className="game">
      <div className="segmented">
        <button className={mode === 'ai' ? 'active' : ''} onClick={() => switchMode('ai')}>Contre l'ordinateur</button>
        <button className={mode === '2p' ? 'active' : ''} onClick={() => switchMode('2p')}>2 joueurs</button>
      </div>

      <div className="scoreboard">
        <div><small>{mode === 'ai' ? 'Vous (X)' : 'Joueur X'}</small><strong>{score.X}</strong></div>
        <div><small>Nuls</small><strong>{score.nul}</strong></div>
        <div><small>{mode === 'ai' ? 'Ordi (O)' : 'Joueur O'}</small><strong>{score.O}</strong></div>
      </div>

      <p className="status">{status}</p>

      <div className="ttt-board">
        {board.map((v, i) => (
          <button
            key={i}
            className={`ttt-cell ${v ? 'filled' : ''} ${win?.line.includes(i) ? 'win' : ''}`}
            onClick={() => play(i)}
            aria-label={`Case ${i + 1}`}
          >
            <span className={v === 'X' ? 'mark-x' : 'mark-o'}>{v}</span>
          </button>
        ))}
      </div>

      <button className="btn btn-primary" onClick={reset}>Nouvelle partie</button>
    </div>
  )
}
