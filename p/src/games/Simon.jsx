import { useEffect, useRef, useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const PADS = ['green', 'red', 'yellow', 'blue']

export default function Simon() {
  const [seq, setSeq] = useState([])
  const [step, setStep] = useState(0)
  const [lit, setLit] = useState(null)
  const [state, setState] = useState('ready') // ready | showing | input | over
  const [best, setBest] = useState(() => getBest('simon'))
  const timers = useRef([])

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => clear, [])

  const show = (s) => {
    clear()
    setState('showing')
    const speed = Math.max(300, 650 - s.length * 25)
    s.forEach((p, i) => {
      timers.current.push(setTimeout(() => setLit(p), 500 + i * speed))
      timers.current.push(setTimeout(() => setLit(null), 500 + i * speed + speed * 0.6))
    })
    timers.current.push(setTimeout(() => { setState('input'); setStep(0) }, 500 + s.length * speed))
  }

  const start = () => {
    const s = [Math.floor(Math.random() * 4)]
    setSeq(s)
    show(s)
  }

  const press = (p) => {
    if (state !== 'input') return
    setLit(p)
    timers.current.push(setTimeout(() => setLit(null), 200))
    if (p !== seq[step]) {
      setState('over')
      setBest(saveBest('simon', seq.length - 1))
      return
    }
    if (step + 1 === seq.length) {
      const s = [...seq, Math.floor(Math.random() * 4)]
      setSeq(s)
      timers.current.push(setTimeout(() => show(s), 500))
      setState('showing')
    } else setStep(step + 1)
  }

  const score = Math.max(0, seq.length - 1)

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Niveau</small><strong>{state === 'ready' ? 0 : score}</strong></div>
        <div><small>Record</small><strong>{best ?? 0}</strong></div>
      </div>
      <p className="status">
        {state === 'ready' && 'Mémorisez la séquence de couleurs et répétez-la'}
        {state === 'showing' && 'Regardez bien…'}
        {state === 'input' && `À vous ! (${step}/${seq.length})`}
        {state === 'over' && `Perdu ! Niveau atteint : ${score}`}
      </p>
      <div className={`simon ${state === 'input' ? 'active' : ''}`}>
        {PADS.map((c, i) => (
          <button key={c} className={`simon-pad ${c} ${lit === i ? 'lit' : ''}`} onClick={() => press(i)} aria-label={c} />
        ))}
      </div>
      {(state === 'ready' || state === 'over') && (
        <button className="btn btn-primary" onClick={start}>{state === 'over' ? 'Rejouer' : 'Commencer'}</button>
      )}
    </div>
  )
}
