export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Unizib — Jeux en ligne</span>
        <div className="footer-links">
          <a href="#morpion">Morpion</a>
          <a href="#memory">Memory</a>
          <a href="#snake">Snake</a>
          <a href="#devine">Devine le nombre</a>
        </div>
      </div>
    </footer>
  )
}
