import { useEffect, useState } from 'react'

const WORDS = [
  'ORDINATEUR', 'MAURITANIE', 'DESERT', 'CHAMEAU', 'ETOILE', 'JARDIN', 'FOOTBALL', 'MUSIQUE',
  'TELEPHONE', 'BIBLIOTHEQUE', 'SOLEIL', 'MONTAGNE', 'CHOCOLAT', 'PAPILLON', 'VOITURE', 'OCEAN',
  'NOUAKCHOTT', 'ECOLE', 'PROGRAMME', 'INTERNET', 'GIRAFE', 'ORANGE', 'AVION', 'CLAVIER',
]
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const MAX_ERRORS = 6
const pick = () => WORDS[Math.floor(Math.random() * WORDS.length)]

export default function Hangman() {
  const [word, setWord] = useState(pick)
  const [guessed, setGuessed] = useState([])
  const [score, setScore] = useState({ won: 0, lost: 0 })

  const errors = guessed.filter((l) => !word.includes(l)).length
  const won = word.split('').every((l) => guessed.includes(l))
  const lost = errors >= MAX_ERRORS
  const over = won || lost

  useEffect(() => {
    if (won) setScore((s) => ({ ...s, won: s.won + 1 }))
    if (lost) setScore((s) => ({ ...s, lost: s.lost + 1 }))
  }, [won, lost])

  const guess = (l) => { if (!over && !guessed.includes(l)) setGuessed((g) => [...g, l]) }

  useEffect(() => {
    const onKey = (e) => { const l = e.key?.toUpperCase(); if (LETTERS.includes(l)) guess(l) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const reset = () => { setWord(pick()); setGuessed([]) }

  return (
    <div className="game">
      <div className="scoreboard">
        <div><small>Gagnés</small><strong>{score.won}</strong></div>
        <div><small>Erreurs</small><strong>{errors}/{MAX_ERRORS}</strong></div>
        <div><small>Perdus</small><strong>{score.lost}</strong></div>
      </div>

      <svg className="hangman-svg" viewBox="0 0 120 120" aria-hidden="true">
        <g stroke="#111113" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M15 112h50M30 112V12h45v12" stroke="#c4c4cc" />
          {errors > 0 && <circle cx="75" cy="33" r="9" />}
          {errors > 1 && <path d="M75 42v30" />}
          {errors > 2 && <path d="M75 50l-12 12" />}
          {errors > 3 && <path d="M75 50l12 12" />}
          {errors > 4 && <path d="M75 72l-10 16" />}
          {errors > 5 && <path d="M75 72l10 16" />}
        </g>
      </svg>

      <div className="hangman-word">
        {word.split('').map((l, i) => (
          <span key={i} className={!guessed.includes(l) && lost ? 'missed' : ''}>{guessed.includes(l) || lost ? l : ''}</span>
        ))}
      </div>

      <p className="status">{won ? 'Bravo, mot trouvé ! 🎉' : lost ? `Perdu ! Le mot était ${word}` : 'Devinez le mot lettre par lettre'}</p>

      <div className="keyboard">
        {LETTERS.map((l) => (
          <button
            key={l}
            disabled={guessed.includes(l) || over}
            className={guessed.includes(l) ? (word.includes(l) ? 'good' : 'bad') : ''}
            onClick={() => guess(l)}
          >
            {l}
          </button>
        ))}
      </div>
      <button className="btn btn-primary" onClick={reset}>{over ? 'Mot suivant' : 'Nouveau mot'}</button>
    </div>
  )
}
