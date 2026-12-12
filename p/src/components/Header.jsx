import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo" onClick={close}>
          <span className="logo-mark">U</span>
          Unizib
        </a>
        <nav className={`nav ${open ? 'open' : ''}`}>
          <a href="#fonctionnalites" onClick={close}>Fonctionnalités</a>
          <a href="#comment" onClick={close}>Comment ça marche</a>
          <a href="#contact" onClick={close}>Contact</a>
          <a href="#contact" className="btn btn-primary" onClick={close}>Commencer</a>
        </nav>
        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
