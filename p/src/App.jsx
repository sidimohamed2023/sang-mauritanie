import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { GAMES, CATEGORIES } from './games/index.js'
import { getBest } from './lib/scores.js'

function currentGame() {
  const id = window.location.hash.replace('#', '')
  return GAMES.find((g) => g.id === id) || null
}

export default function App() {
  const [game, setGame] = useState(currentGame)
  const [cat, setCat] = useState('Tous')

  useEffect(() => {
    const onHash = () => {
      setGame(currentGame())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Game = game?.component
  const list = cat === 'Tous' ? GAMES : GAMES.filter((g) => g.cat === cat)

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

            <div className="chips">
              {CATEGORIES.map((c) => (
                <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
                  {c}
                  <span>{c === 'Tous' ? GAMES.length : GAMES.filter((g) => g.cat === c).length}</span>
                </button>
              ))}
            </div>

            <section className="games-grid">
              {list.map((g) => {
                const best = g.bestKey ? getBest(g.bestKey) : null
                return (
                  <a key={g.id} href={`#${g.id}`} className="game-card">
                    <div className="game-card-top">
                      <span className="game-card-emoji">{g.emoji}</span>
                      <span className="tag">{g.cat}</span>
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
