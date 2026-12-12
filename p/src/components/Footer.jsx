import { GAMES } from '../games/index.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Unizib — {GAMES.length} jeux en ligne</span>
        <div className="footer-links">
          {GAMES.slice(0, 6).map((g) => (
            <a key={g.id} href={`#${g.id}`}>{g.name}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
