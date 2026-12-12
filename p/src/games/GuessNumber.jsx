import { useState } from 'react'
import { getBest, saveBest } from '../lib/scores.js'

const MAX = 100
const secret = () => Math.floor(Math.random() * MAX) + 1

export default function GuessNumber() {
  const [target, setTarget] = useState(secret)
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [won, setWon] = useState(false)
  const [best, setBest] = useState(() => getBest('guess'))

  const submit = (e) => {
    e.preventDefault()
    const n = Number(value)
    if (!Number.isInteger(n) || n < 1 || n > MAX || won) return
    const hint = n === target ? 'gagné' : n < target ? 'plus' : 'moins'
    const next = [{ n, hint }, ...history]
    setHistory(next)
    setValue('')
    if (hint === 'gagné') {
      setWon(true)
      setBest(saveBest('guess', next.length, true))
    }
  }

  const reset = () => {
    setTarget(secret())
    setHistory([])
    setValue('')
    setWon(false)
  }

  const last = history[0]

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Essais</small><strong>{history.length}</strong></div>
        <div><small>Record</small><strong>{best ?? '—'}</strong></div>
      </div>

      <p className="status">
        {won
          ? `Bravo ! C'était ${target}, trouvé en ${history.length} essai${history.length > 1 ? 's' : ''} 🎉`
          : last
            ? last.hint === 'plus' ? `C'est plus que ${last.n} ⬆️` : `C'est moins que ${last.n} ⬇️`
            : `Devinez le nombre entre 1 et ${MAX}`}
      </p>

      {!won ? (
        <form className="guess-form" onSubmit={submit}>
          <input
            type="number"
            min="1"
            max={MAX}
            inputMode="numeric"
            placeholder="Votre nombre"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
          />
          <button className="btn btn-primary" type="submit">Valider</button>
        </form>
      ) : (
        <button className="btn btn-primary" onClick={reset}>Rejouer</button>
      )}

      {history.length > 0 && (
        <ul className="guess-history">
          {history.map((h, i) => (
            <li key={i} className={h.hint === 'gagné' ? 'ok' : ''}>
              <strong>{h.n}</strong>
              <span>{h.hint === 'gagné' ? '✓ Trouvé' : h.hint === 'plus' ? 'Plus ⬆️' : 'Moins ⬇️'}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
