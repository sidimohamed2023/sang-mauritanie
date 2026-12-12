import { useState } from 'react'

const CHOICES = [
  { id: 'pierre', emoji: '✊', label: 'Pierre', beats: 'ciseaux' },
  { id: 'feuille', emoji: '✋', label: 'Feuille', beats: 'pierre' },
  { id: 'ciseaux', emoji: '✌️', label: 'Ciseaux', beats: 'feuille' },
]

export default function RockPaperScissors() {
  const [score, setScore] = useState({ you: 0, cpu: 0, draw: 0 })
  const [last, setLast] = useState(null)

  const play = (choice) => {
    const cpu = CHOICES[Math.floor(Math.random() * 3)]
    const result = choice.id === cpu.id ? 'draw' : choice.beats === cpu.id ? 'you' : 'cpu'
    setScore((s) => ({ ...s, [result]: s[result] + 1 }))
    setLast({ you: choice, cpu, result, key: Date.now() })
  }

  const msg = !last ? 'Choisissez votre coup'
    : last.result === 'you' ? `${last.you.label} bat ${last.cpu.label.toLowerCase()} — gagné ! 🎉`
      : last.result === 'cpu' ? `${last.cpu.label} bat ${last.you.label.toLowerCase()} — perdu`
        : 'Égalité 🤝'

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Vous</small><strong>{score.you}</strong></div>
        <div><small>Nuls</small><strong>{score.draw}</strong></div>
        <div><small>Ordi</small><strong>{score.cpu}</strong></div>
      </div>

      <div className="rps-arena" key={last?.key}>
        <div className={`rps-hand ${last?.result === 'you' ? 'win' : ''}`}>
          <span>{last ? last.you.emoji : '❔'}</span><small>Vous</small>
        </div>
        <span className="rps-vs">VS</span>
        <div className={`rps-hand ${last?.result === 'cpu' ? 'win' : ''}`}>
          <span>{last ? last.cpu.emoji : '❔'}</span><small>Ordinateur</small>
        </div>
      </div>

      <p className="status">{msg}</p>

      <div className="rps-choices">
        {CHOICES.map((c) => (
          <button key={c.id} className="rps-btn" onClick={() => play(c)}>
            <span>{c.emoji}</span>{c.label}
          </button>
        ))}
      </div>
      <button className="btn btn-ghost-sm" onClick={() => { setScore({ you: 0, cpu: 0, draw: 0 }); setLast(null) }}>
        Remettre à zéro
      </button>
    </div>
  )
}
