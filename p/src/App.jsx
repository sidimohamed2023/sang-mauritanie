import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { GAMES, CATEGORIES } from './games/index.js'
import { getBest } from './lib/scores.js'

function currentGame() {
  const id = window.location.hash.replace('#', '')
  return GAMES.find((g) => g.id === id) || null
}

const tint = (g) => ({ '--g': g.color, '--g-ink': g.ink })

// Touche en relief : le motif visuel de toute l'appli
function Key({ game, size = 'md', as = 'span', href, style }) {
  const Tag = as
  return (
    <Tag href={href} className={`key key-${size}`} style={{ ...tint(game), ...style }} aria-label={href ? game.name : undefined}>
      <span className="key-cap">{game.emoji}</span>
    </Tag>
  )
}

function Home() {
  const [cat, setCat] = useState('Tous')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    return GAMES.filter((g) => (cat === 'Tous' || g.cat === cat) && norm(g.name + ' ' + g.desc).includes(norm(q)))
  }, [cat, q])

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Douze jeux, un seul geste pour commencer.</h1>
          <p>Morpion, Snake, 2048, Démineur… Les classiques, sans compte ni téléchargement. Touchez une touche et jouez.</p>
          <div className="hero-actions">
            <a href={`#${GAMES[Math.floor(Date.now() / 864e5) % GAMES.length].id}`} className="btn btn-key">Jeu du jour</a>
            <a href="#jeux" className="btn btn-plain">Voir tous les jeux</a>
          </div>
        </div>
        <div className="keyboard-hero" role="list">
          {GAMES.map((g, i) => (
            <Key key={g.id} game={g} size="lg" as="a" href={`#${g.id}`} style={{ '--i': i }} />
          ))}
        </div>
      </section>

      <section id="jeux" className="library">
        <div className="library-head">
          <h2>Tous les jeux</h2>
          <label className="search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" placeholder="Chercher un jeu" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </div>

        <div className="chips" role="tablist">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="empty">
            <p>Aucun jeu ne correspond à « {q} ».</p>
            <button className="btn btn-plain" onClick={() => { setQ(''); setCat('Tous') }}>Afficher tous les jeux</button>
          </div>
        ) : (
          <div className="games-grid">
            {list.map((g) => {
              const best = g.bestKey ? getBest(g.bestKey) : null
              return (
                <a key={g.id} href={`#${g.id}`} className="game-card" style={tint(g)}>
                  <Key game={g} />
                  <div className="game-card-body">
                    <h3>{g.name}</h3>
                    <p>{g.desc}</p>
                    <div className="game-card-meta">
                      <span className="cat">{g.cat}</span>
                      {best != null && <span className="best">Record : {best} {g.bestLabel}</span>}
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}

function GamePage({ game }) {
  const Game = game.component
  const others = GAMES.filter((g) => g.id !== game.id && g.cat === game.cat)
    .concat(GAMES.filter((g) => g.cat !== game.cat))
    .slice(0, 4)

  return (
    <section className="game-page" style={tint(game)}>
      <div className="game-band">
        <a href="#" className="back">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          Tous les jeux
        </a>
        <div className="game-head">
          <Key game={game} size="lg" />
          <div>
            <h1>{game.name}</h1>
            <p>{game.desc}</p>
          </div>
        </div>
      </div>

      <div className="game-panel">
        <Game key={game.id} />
      </div>

      <div className="more">
        <h2>Vous aimerez aussi</h2>
        <div className="more-list">
          {others.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="more-item" style={tint(g)}>
              <Key game={g} size="sm" />
              <span>{g.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [game, setGame] = useState(currentGame)

  useEffect(() => {
    const onHash = () => {
      const g = currentGame()
      setGame(g)
      if (window.location.hash !== '#jeux') window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <Header />
      <main className="container main">
        {game ? <GamePage game={game} /> : <Home />}
      </main>
      <Footer />
    </>
  )
}
