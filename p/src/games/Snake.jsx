import { useCallback, useEffect, useRef, useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const SIZE = 16
const START = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }]
const DIRS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
}

function randomFood(snake) {
  while (true) {
    const f = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }
    if (!snake.some((s) => s.x === f.x && s.y === f.y)) return f
  }
}

export default function Snake() {
  const [snake, setSnake] = useState(START)
  const [food, setFood] = useState({ x: 12, y: 8 })
  const [state, setState] = useState('ready') // ready | playing | over
  const [best, setBest] = useState(() => getBest('snake'))
  const dir = useRef(DIRS.ArrowRight)
  const nextDir = useRef(DIRS.ArrowRight)

  const score = snake.length - START.length
  const speed = Math.max(70, 150 - score * 4)

  const turn = useCallback((d) => {
    const cur = dir.current
    if (d.x === -cur.x && d.y === -cur.y) return // pas de demi-tour
    nextDir.current = d
    setState((s) => (s === 'ready' ? 'playing' : s))
  }, [])

  const start = () => {
    setSnake(START)
    setFood({ x: 12, y: 8 })
    dir.current = DIRS.ArrowRight
    nextDir.current = DIRS.ArrowRight
    setState('playing')
  }

  // Clavier
  useEffect(() => {
    const onKey = (e) => {
      const map = { w: 'ArrowUp', z: 'ArrowUp', s: 'ArrowDown', a: 'ArrowLeft', q: 'ArrowLeft', d: 'ArrowRight' }
      const key = DIRS[e.key] ? e.key : map[e.key?.toLowerCase()]
      if (key) {
        e.preventDefault()
        if (state === 'over') return
        turn(DIRS[key])
      } else if (e.key === ' ' && state !== 'playing') {
        e.preventDefault()
        start()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state, turn])

  // Boucle de jeu
  useEffect(() => {
    if (state !== 'playing') return
    const t = setInterval(() => {
      setSnake((prev) => {
        dir.current = nextDir.current
        const head = { x: prev[0].x + dir.current.x, y: prev[0].y + dir.current.y }
        const hitWall = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE
        const hitSelf = prev.some((s) => s.x === head.x && s.y === head.y)
        if (hitWall || hitSelf) {
          setState('over')
          setBest(saveBest('snake', prev.length - START.length))
          return prev
        }
        const eat = head.x === food.x && head.y === food.y
        const next = [head, ...prev]
        if (eat) setFood(randomFood(next))
        else next.pop()
        return next
      })
    }, speed)
    return () => clearInterval(t)
  }, [state, food, speed])

  const cells = []
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const idx = snake.findIndex((s) => s.x === x && s.y === y)
      const isFood = food.x === x && food.y === y
      cells.push(
        <div
          key={`${x}-${y}`}
          className={`snake-cell ${idx === 0 ? 'head' : idx > 0 ? 'body' : ''} ${isFood ? 'food' : ''}`}
        />
      )
    }
  }

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Score</small><strong>{score}</strong></div>
        <div><small>Record</small><strong>{best ?? 0}</strong></div>
      </div>

      <p className="status">
        {state === 'ready' && 'Appuyez sur une flèche ou « Jouer » pour commencer'}
        {state === 'playing' && 'Mangez les pommes, évitez les murs !'}
        {state === 'over' && `Perdu ! Score : ${score}`}
      </p>

      <div className="snake-wrap">
        <div className="snake-board" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
          {cells}
        </div>
        {state !== 'playing' && (
          <div className="snake-overlay">
            <button className="btn btn-primary" onClick={start}>
              {state === 'over' ? 'Rejouer' : 'Jouer'}
            </button>
          </div>
        )}
      </div>

      <div className="pad">
        <button onClick={() => turn(DIRS.ArrowUp)} aria-label="Haut">▲</button>
        <div>
          <button onClick={() => turn(DIRS.ArrowLeft)} aria-label="Gauche">◀</button>
          <button onClick={() => turn(DIRS.ArrowDown)} aria-label="Bas">▼</button>
          <button onClick={() => turn(DIRS.ArrowRight)} aria-label="Droite">▶</button>
        </div>
      </div>
    </div>
  )
}
