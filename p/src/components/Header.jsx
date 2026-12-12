export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo">
          <span className="logo-mark">U</span>
          Unizib
        </a>
        <nav className="nav">
          <a href="#">Jeux</a>
          <a href="#morpion" className="btn btn-primary">Jouer</a>
        </nav>
      </div>
    </header>
  )
}
