import { useEffect, useRef, useState } from 'react'

// Terrain (coordonnées logiques)
const W = 900
const H = 560
const M = 40 // marge autour du terrain pour voir les cages
const CW = W + M * 2
const CH = H + M * 2
const GOAL_H = 150
const GOAL_TOP = (H - GOAL_H) / 2
const GOAL_BOTTOM = GOAL_TOP + GOAL_H
const GOAL_DEPTH = 30

const PR = 18 // rayon joueur
const BR = 10 // rayon ballon
const PLAYER_SPEED = 3.3
const KICK_POWER = 12.5
const FRICTION = 0.985
const MAX_BALL_SPEED = 16
const MATCH_SECONDS = 90

const AI_LEVELS = {
  facile: { speed: 2.2, kick: 8.5, aim: 70 },
  normal: { speed: 2.85, kick: 10.5, aim: 45 },
  difficile: { speed: 3.4, kick: 12.5, aim: 25 },
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function kickoffState() {
  return {
    player: { x: W * 0.25, y: H / 2, vx: 0, vy: 0, dir: 0 },
    ai: { x: W * 0.75, y: H / 2, vx: 0, vy: 0, dir: Math.PI },
    ball: { x: W / 2, y: H / 2, vx: 0, vy: 0, rot: 0 },
  }
}

function initialState() {
  return {
    ...kickoffState(),
    score: { you: 0, cpu: 0 },
    timeLeft: MATCH_SECONDS,
    frames: 0,
    kickCd: 0,
    aiCd: 0,
    freeze: 60, // petite pause avant le coup d'envoi
    message: 'Coup d’envoi !',
    paused: false,
    over: false,
  }
}

// Le ballon est poussé par un joueur qui le touche (dribble)
function pushBall(pl, ball) {
  const dx = ball.x - pl.x
  const dy = ball.y - pl.y
  const d = Math.hypot(dx, dy) || 0.0001
  const min = PR + BR
  if (d >= min) return
  const nx = dx / d
  const ny = dy / d
  ball.x = pl.x + nx * min
  ball.y = pl.y + ny * min
  const vn = ball.vx * nx + ball.vy * ny
  const pv = pl.vx * nx + pl.vy * ny
  const target = Math.max(pv * 1.15 + 0.8, 0.8)
  if (vn < target) {
    ball.vx += (target - vn) * nx
    ball.vy += (target - vn) * ny
  }
}

function kick(ball, fromX, fromY, power, aimX, aimY) {
  let dx, dy
  if (aimX !== undefined) {
    dx = aimX - ball.x
    dy = aimY - ball.y
  } else {
    dx = ball.x - fromX
    dy = ball.y - fromY
  }
  const d = Math.hypot(dx, dy) || 1
  ball.vx = (dx / d) * power
  ball.vy = (dy / d) * power
}

export default function Game({ level, onEnd, onQuit }) {
  const canvasRef = useRef(null)
  const st = useRef(initialState())
  const keys = useRef(new Set())
  const joy = useRef({ x: 0, y: 0 })
  const shootBtn = useRef(false)
  const [score, setScore] = useState({ you: 0, cpu: 0 })
  const [timeLeft, setTimeLeft] = useState(MATCH_SECONDS)
  const [paused, setPaused] = useState(false)
  const onEndRef = useRef(onEnd)
  onEndRef.current = onEnd

  const togglePause = () => {
    const s = st.current
    if (s.over) return
    s.paused = !s.paused
    setPaused(s.paused)
  }

  // Clavier
  useEffect(() => {
    const block = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']
    const down = (e) => {
      if (block.includes(e.code)) e.preventDefault()
      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (!e.repeat) togglePause()
        return
      }
      keys.current.add(e.code)
    }
    const up = (e) => keys.current.delete(e.code)
    const blur = () => keys.current.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [])

  // Boucle de jeu
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = CW * dpr
    canvas.height = CH * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const ai = AI_LEVELS[level] || AI_LEVELS.normal

    const goal = (s, who) => {
      if (who === 'you') s.score.you++
      else s.score.cpu++
      setScore({ ...s.score })
      s.message = who === 'you' ? 'BUT ! ⚽' : 'But du CPU…'
      s.freeze = 80
      s.afterGoal = true
    }

    const step = () => {
      const s = st.current
      if (s.over || s.paused) return

      if (s.freeze > 0) {
        s.freeze--
        if (s.freeze === 0) {
          if (s.afterGoal) {
            Object.assign(s, kickoffState())
            s.afterGoal = false
            s.message = ''
          } else {
            s.message = ''
          }
        }
        return
      }

      // Chrono
      s.frames++
      if (s.frames % 60 === 0) {
        s.timeLeft--
        setTimeLeft(s.timeLeft)
        if (s.timeLeft <= 0) {
          s.over = true
          s.message = 'Fin du match'
          setTimeout(() => onEndRef.current({ ...s.score }), 900)
          return
        }
      }

      const { player: p, ai: c, ball: b } = s
      const k = keys.current

      // --- Joueur ---
      let dx = 0
      let dy = 0
      if (k.has('ArrowLeft') || k.has('KeyA')) dx -= 1
      if (k.has('ArrowRight') || k.has('KeyD')) dx += 1
      if (k.has('ArrowUp') || k.has('KeyW')) dy -= 1
      if (k.has('ArrowDown') || k.has('KeyS')) dy += 1
      dx += joy.current.x
      dy += joy.current.y
      const len = Math.hypot(dx, dy)
      if (len > 1) {
        dx /= len
        dy /= len
      }
      const sprint = k.has('ShiftLeft') || k.has('ShiftRight')
      const sp = PLAYER_SPEED * (sprint ? 1.35 : 1)
      p.vx = dx * sp
      p.vy = dy * sp
      if (len > 0.1) p.dir = Math.atan2(dy, dx)
      p.x = clamp(p.x + p.vx, PR, W - PR)
      p.y = clamp(p.y + p.vy, PR, H - PR)

      if (s.kickCd > 0) s.kickCd--
      const wantShoot = k.has('Space') || shootBtn.current
      if (wantShoot && s.kickCd === 0 && Math.hypot(b.x - p.x, b.y - p.y) < PR + BR + 12) {
        // Tir dans la direction du déplacement si on bouge, sinon vers le ballon
        if (len > 0.1) {
          const ax = b.x + Math.cos(p.dir) * 100
          const ay = b.y + Math.sin(p.dir) * 100
          kick(b, p.x, p.y, KICK_POWER, ax, ay)
        } else {
          kick(b, p.x, p.y, KICK_POWER)
        }
        s.kickCd = 20
      }

      // --- Ordinateur (attaque la cage de gauche, x = 0) ---
      const gx = b.x - 0
      const gy = b.y - H / 2
      const gl = Math.hypot(gx, gy) || 1
      let tx = b.x + (gx / gl) * (PR + BR - 4)
      let ty = b.y + (gy / gl) * (PR + BR - 4)
      // Si l'IA est du mauvais côté du ballon, elle le contourne
      if (c.x < b.x - 4) {
        tx = b.x + PR + BR + 10
        ty = b.y + (c.y < b.y ? -1 : 1) * (PR + BR + 14)
      }
      // En défense : si le ballon est loin dans le camp du joueur, l'IA se replace un peu
      if (b.x < W * 0.3 && p.x < b.x) {
        tx = (tx + W * 0.55) / 2
      }
      let cx = tx - c.x
      let cy = ty - c.y
      const cl = Math.hypot(cx, cy)
      const csp = Math.min(ai.speed, cl)
      c.vx = cl > 0 ? (cx / cl) * csp : 0
      c.vy = cl > 0 ? (cy / cl) * csp : 0
      if (cl > 0.5) c.dir = Math.atan2(c.vy, c.vx)
      c.x = clamp(c.x + c.vx, PR, W - PR)
      c.y = clamp(c.y + c.vy, PR, H - PR)

      if (s.aiCd > 0) s.aiCd--
      const cDist = Math.hypot(b.x - c.x, b.y - c.y)
      if (s.aiCd === 0 && cDist < PR + BR + 8 && c.x > b.x) {
        const near = b.x < W * 0.55
        const danger = b.x > W * 0.75
        if (near || danger) {
          const aimY = H / 2 + (Math.random() * 2 - 1) * ai.aim
          kick(b, c.x, c.y, ai.kick, -20, aimY)
          s.aiCd = 35
        }
      }

      // Collision joueur / IA
      {
        const ddx = c.x - p.x
        const ddy = c.y - p.y
        const d = Math.hypot(ddx, ddy) || 0.0001
        if (d < PR * 2) {
          const o = (PR * 2 - d) / 2
          p.x = clamp(p.x - (ddx / d) * o, PR, W - PR)
          p.y = clamp(p.y - (ddy / d) * o, PR, H - PR)
          c.x = clamp(c.x + (ddx / d) * o, PR, W - PR)
          c.y = clamp(c.y + (ddy / d) * o, PR, H - PR)
        }
      }

      pushBall(p, b)
      pushBall(c, b)

      // --- Ballon ---
      const bs = Math.hypot(b.vx, b.vy)
      if (bs > MAX_BALL_SPEED) {
        b.vx = (b.vx / bs) * MAX_BALL_SPEED
        b.vy = (b.vy / bs) * MAX_BALL_SPEED
      }
      b.x += b.vx
      b.y += b.vy
      b.vx *= FRICTION
      b.vy *= FRICTION
      b.rot += Math.hypot(b.vx, b.vy) / BR

      const inMouth = b.y > GOAL_TOP + 2 && b.y < GOAL_BOTTOM - 2

      if (b.y < BR) { b.y = BR; b.vy = Math.abs(b.vy) * 0.8 }
      if (b.y > H - BR) { b.y = H - BR; b.vy = -Math.abs(b.vy) * 0.8 }

      if (inMouth) {
        if (b.x < -BR) return goal(s, 'cpu')
        if (b.x > W + BR) return goal(s, 'you')
      } else {
        if (b.x < BR) { b.x = BR; b.vx = Math.abs(b.vx) * 0.8 }
        if (b.x > W - BR) { b.x = W - BR; b.vx = -Math.abs(b.vx) * 0.8 }
      }
    }

    let raf
    let last = performance.now()
    let acc = 0
    const frame = (now) => {
      acc += Math.min(now - last, 100)
      last = now
      while (acc >= 1000 / 60) {
        step()
        acc -= 1000 / 60
      }
      draw(ctx, st.current)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [level])

  const mm = Math.floor(Math.max(timeLeft, 0) / 60)
  const ss = String(Math.max(timeLeft, 0) % 60).padStart(2, '0')

  return (
    <div className="game">
      <div className="hud">
        <button className="hud-btn" onClick={onQuit} aria-label="Quitter">✕</button>
        <div className="scoreboard">
          <span className="team blue">TOI</span>
          <span className="goals">{score.you}</span>
          <span className="sep">:</span>
          <span className="goals">{score.cpu}</span>
          <span className="team red">CPU</span>
        </div>
        <div className="clock">{mm}:{ss}</div>
        <button className="hud-btn" onClick={togglePause} aria-label="Pause">{paused ? '▶' : '❚❚'}</button>
      </div>

      <div className="pitch-wrap">
        <canvas ref={canvasRef} className="pitch" style={{ aspectRatio: `${CW} / ${CH}` }} />
        {paused && (
          <div className="overlay">
            <div className="overlay-box">
              <h2>Pause</h2>
              <button className="play" onClick={togglePause}>Reprendre</button>
              <button className="secondary" onClick={onQuit}>Quitter</button>
            </div>
          </div>
        )}
      </div>

      <div className="touch-controls">
        <Joystick joy={joy} />
        <button
          className="shoot"
          onPointerDown={(e) => { e.preventDefault(); shootBtn.current = true }}
          onPointerUp={() => { shootBtn.current = false }}
          onPointerLeave={() => { shootBtn.current = false }}
          onPointerCancel={() => { shootBtn.current = false }}
        >
          TIR
        </button>
      </div>
    </div>
  )
}

function Joystick({ joy }) {
  const baseRef = useRef(null)
  const [knob, setKnob] = useState({ x: 0, y: 0 })
  const active = useRef(false)

  const update = (e) => {
    const r = baseRef.current.getBoundingClientRect()
    const rad = r.width / 2
    let x = (e.clientX - (r.left + rad)) / rad
    let y = (e.clientY - (r.top + rad)) / rad
    const l = Math.hypot(x, y)
    if (l > 1) { x /= l; y /= l }
    joy.current = { x: Math.abs(x) < 0.15 ? 0 : x, y: Math.abs(y) < 0.15 ? 0 : y }
    setKnob({ x: x * rad * 0.6, y: y * rad * 0.6 })
  }
  const end = () => {
    active.current = false
    joy.current = { x: 0, y: 0 }
    setKnob({ x: 0, y: 0 })
  }

  return (
    <div
      ref={baseRef}
      className="joystick"
      onPointerDown={(e) => {
        active.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        update(e)
      }}
      onPointerMove={(e) => active.current && update(e)}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className="knob" style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  )
}

// ---------- Dessin ----------
function draw(ctx, s) {
  ctx.fillStyle = '#0f3d22'
  ctx.fillRect(0, 0, CW, CH)
  ctx.save()
  ctx.translate(M, M)

  // Pelouse rayée
  const stripes = 10
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? '#2a8a45' : '#2f9a4d'
    ctx.fillRect((i * W) / stripes, 0, W / stripes + 1, H)
  }

  // Lignes
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'
  ctx.lineWidth = 3
  ctx.strokeRect(0, 0, W, H)
  ctx.beginPath()
  ctx.moveTo(W / 2, 0)
  ctx.lineTo(W / 2, H)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(W / 2, H / 2, 70, 0, Math.PI * 2)
  ctx.stroke()
  dot(ctx, W / 2, H / 2, 4)

  const boxW = 130
  const boxH = 300
  const smallW = 50
  const smallH = 190
  ctx.strokeRect(0, (H - boxH) / 2, boxW, boxH)
  ctx.strokeRect(W - boxW, (H - boxH) / 2, boxW, boxH)
  ctx.strokeRect(0, (H - smallH) / 2, smallW, smallH)
  ctx.strokeRect(W - smallW, (H - smallH) / 2, smallW, smallH)
  dot(ctx, 95, H / 2, 3)
  dot(ctx, W - 95, H / 2, 3)
  ctx.beginPath()
  ctx.arc(95, H / 2, 70, -0.93, 0.93)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(W - 95, H / 2, 70, Math.PI - 0.93, Math.PI + 0.93)
  ctx.stroke()

  // Cages
  drawGoal(ctx, -GOAL_DEPTH, '#dbeafe')
  drawGoal(ctx, W, '#fee2e2')

  // Joueurs + ballon
  drawPlayer(ctx, s.player, '#2563eb', '#1e3a8a', '10')
  drawPlayer(ctx, s.ai, '#dc2626', '#7f1d1d', '9')
  drawBall(ctx, s.ball)

  // Message
  if (s.message) {
    ctx.fillStyle = 'rgba(0,0,0,0.45)'
    ctx.fillRect(W / 2 - 200, H / 2 - 45, 400, 90)
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 44px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(s.message, W / 2, H / 2 + 2)
  }

  ctx.restore()
}

function dot(ctx, x, y, r) {
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

function drawGoal(ctx, x, tint) {
  ctx.save()
  ctx.fillStyle = 'rgba(255,255,255,0.15)'
  ctx.fillRect(x, GOAL_TOP, GOAL_DEPTH, GOAL_H)
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'
  ctx.lineWidth = 1
  for (let i = 0; i <= GOAL_DEPTH; i += 6) {
    ctx.beginPath()
    ctx.moveTo(x + i, GOAL_TOP)
    ctx.lineTo(x + i, GOAL_BOTTOM)
    ctx.stroke()
  }
  for (let j = GOAL_TOP; j <= GOAL_BOTTOM; j += 6) {
    ctx.beginPath()
    ctx.moveTo(x, j)
    ctx.lineTo(x + GOAL_DEPTH, j)
    ctx.stroke()
  }
  ctx.strokeStyle = tint
  ctx.lineWidth = 5
  ctx.strokeRect(x, GOAL_TOP, GOAL_DEPTH, GOAL_H)
  ctx.restore()
}

function drawPlayer(ctx, pl, color, dark, num) {
  // Ombre
  ctx.fillStyle = 'rgba(0,0,0,0.25)'
  ctx.beginPath()
  ctx.ellipse(pl.x + 3, pl.y + 5, PR, PR * 0.8, 0, 0, Math.PI * 2)
  ctx.fill()
  // Corps
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(pl.x, pl.y, PR, 0, Math.PI * 2)
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = dark
  ctx.stroke()
  // Direction
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(pl.x + Math.cos(pl.dir) * (PR - 5), pl.y + Math.sin(pl.dir) * (PR - 5), 3.5, 0, Math.PI * 2)
  ctx.fill()
  // Numéro
  ctx.fillStyle = '#fff'
  ctx.font = 'bold 15px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(num, pl.x, pl.y + 1)
}

function drawBall(ctx, b) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)'
  ctx.beginPath()
  ctx.ellipse(b.x + 3, b.y + 4, BR, BR * 0.75, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.save()
  ctx.translate(b.x, b.y)
  ctx.rotate(b.rot)
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(0, 0, BR, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#111'
  ctx.lineWidth = 1.2
  ctx.stroke()
  ctx.fillStyle = '#111'
  ctx.beginPath()
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2)
  ctx.fill()
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5
    ctx.beginPath()
    ctx.arc(Math.cos(a) * 7.5, Math.sin(a) * 7.5, 2, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}
