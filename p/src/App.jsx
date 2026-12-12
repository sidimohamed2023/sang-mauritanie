import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import TicTacToe from './games/TicTacToe.jsx'
import Memory from './games/Memory.jsx'
import Snake from './games/Snake.jsx'
import GuessNumber from './games/GuessNumber.jsx'
import { getBest } from './lib/scores.js'

export const GAMES = [
  { id: 'morpion', name: 'Morpion', emoji: '⭕', desc: 'Alignez trois symboles contre l\'ordinateur ou un ami.', tag: '1-2 joueurs', component: TicTacToe },
  { id: 'memory', name: 'Memory', emoji: '🃏', desc: 'Retournez les cartes et retrouvez toutes les paires.', tag: 'Mémoire', component: Memory, bestKey: 'memory', bestLabel: 'coups' },
  { id: 'snake', name: 'Snake', emoji: '🐍', desc: 'Guidez le serpent, mangez les pommes, ne touchez pas les murs.', tag: 'Arcade', component: Snake, bestKey: 'snake', bestLabel: 'pts' },
  { id: 'devine', name: 'Devine le nombre', emoji: '🔢', desc: 'Trouvez le nombre secret entre 1 et 100.', tag: 'Logique', component: GuessNumber, bestKey: 'guess', bestLabel: 'essais' },
]

function currentGame() {
  const id = window.location.hash.replace('#', '')
  return GAMES.find((g) => g.id === id) || null
}

export default function App() {
  const [game, setGame] = useState(currentGame)

  useEffect(() => {
    const onHash = () => {
      setGame(currentGame())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Game = game?.component

  return (
    <>
      <Header />
      <main className="container main">
        {game ? (
          <section className="game-page">
            <a href="#" className="back">← Tous les jeux</a>
            <div className="game-head">
              <span className="game-emoji">{game.emoji}</span>
              <div>
                <h1>{game.name}</h1>
                <p>{game.desc}</p>
              </div>
            </div>
            <div className="game-panel">
              <Game key={game.id} />
            </div>
          </section>
        ) : (
          <>
            <section className="hero">
              <span className="badge"><span className="badge-dot" /> {GAMES.length} jeux disponibles</span>
              <h1>Jouez, <span>simplement.</span></h1>
              <p>Des jeux classiques, rapides et gratuits. Directement dans votre navigateur, sur ordinateur comme sur mobile.</p>
            </section>

            <section className="games-grid">
              {GAMES.map((g) => {
                const best = g.bestKey ? getBest(g.bestKey) : null
                return (
                  <a key={g.id} href={`#${g.id}`} className="game-card">
                    <div className="game-card-top">
                      <span className="game-card-emoji">{g.emoji}</span>
                      <span className="tag">{g.tag}</span>
                    </div>
                    <h3>{g.name}</h3>
                    <p>{g.desc}</p>
                    <div className="game-card-foot">
                      <span className="play">Jouer →</span>
                      {best != null && <span className="best">🏆 {best} {g.bestLabel}</span>}
                    </div>
                  </a>
                )
              })}
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
