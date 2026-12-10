import { useState } from 'react'
import Game from './Game.jsx'

const LEVELS = [
  { id: 'facile', label: 'Facile' },
  { id: 'normal', label: 'Normal' },
  { id: 'difficile', label: 'Difficile' },
]

export default function App() {
  const [screen, setScreen] = useState('menu')
  const [level, setLevel] = useState('normal')
  const [result, setResult] = useState(null)
  const [round, setRound] = useState(0)

  const start = () => {
    setRound((r) => r + 1)
    setScreen('game')
  }

  const handleEnd = (score) => {
    setResult(score)
    setScreen('end')
  }

  return (
    <div className="app">
      {screen === 'menu' && (
        <div className="panel">
          <div className="logo">⚽</div>
          <h1>Play Football</h1>
          <p className="subtitle">Un match 1 contre 1 face à l'ordinateur. Marque plus de buts que lui en 90 secondes !</p>

          <div className="levels">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                className={`level ${level === l.id ? 'active' : ''}`}
                onClick={() => setLevel(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button className="play" onClick={start}>Jouer</button>

          <ul className="help">
            <li><kbd>Flèches</kbd> ou <kbd>ZQSD</kbd> : se déplacer</li>
            <li><kbd>Espace</kbd> : tirer</li>
            <li><kbd>Maj</kbd> : sprinter</li>
            <li><kbd>P</kbd> : pause</li>
            <li>Sur téléphone : joystick à gauche, bouton TIR à droite</li>
          </ul>
        </div>
      )}

      {screen === 'game' && (
        <Game key={round} level={level} onEnd={handleEnd} onQuit={() => setScreen('menu')} />
      )}

      {screen === 'end' && result && (
        <div className="panel">
          <div className="logo">{result.you > result.cpu ? '🏆' : result.you < result.cpu ? '😓' : '🤝'}</div>
          <h1>
            {result.you > result.cpu ? 'Victoire !' : result.you < result.cpu ? 'Défaite' : 'Match nul'}
          </h1>
          <div className="final-score">
            <span className="blue">Toi {result.you}</span>
            <span className="dash">–</span>
            <span className="red">{result.cpu} CPU</span>
          </div>
          <div className="row">
            <button className="play" onClick={start}>Rejouer</button>
            <button className="secondary" onClick={() => setScreen('menu')}>Menu</button>
          </div>
        </div>
      )}
    </div>
  )
}
