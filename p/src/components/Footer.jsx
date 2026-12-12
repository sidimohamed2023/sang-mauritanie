export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Unizib. Tous droits réservés.</span>
        <div className="footer-links">
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#comment">Comment ça marche</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
