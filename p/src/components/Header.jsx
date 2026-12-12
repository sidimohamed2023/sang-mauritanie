import { useEffect, useState } from 'react'

const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent)

export default function Header() {
  const [prompt, setPrompt] = useState(null) // événement d'installation (Android, ordinateur)
  const [installed, setInstalled] = useState(isStandalone)
  const [help, setHelp] = useState(false)

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setPrompt(e) }
    const onInstalled = () => { setInstalled(true); setPrompt(null) }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = async () => {
    if (prompt) {
      prompt.prompt()
      const { outcome } = await prompt.userChoice
      if (outcome === 'accepted') setInstalled(true)
      setPrompt(null)
    } else {
      setHelp(true)
    }
  }

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href="#" className="logo">
            <span className="logo-mark">U</span>
            Unizib
          </a>
          <nav className="nav">
            <a href="#">Jeux</a>
            {!installed && (
              <button className="btn btn-outline" onClick={install}>⬇ Installer l'appli</button>
            )}
          </nav>
        </div>
      </header>

      {help && (
        <div className="modal-backdrop" onClick={() => setHelp(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Installer Unizib">
            <img src="/icon-192.png" alt="" className="modal-icon" />
            <h2>Installer Unizib</h2>
            {isIOS() ? (
              <ol>
                <li>Ouvrez ce site dans <b>Safari</b>.</li>
                <li>Touchez le bouton <b>Partager</b> (carré avec une flèche ↑).</li>
                <li>Choisissez <b>« Sur l'écran d'accueil »</b>, puis <b>Ajouter</b>.</li>
              </ol>
            ) : (
              <ol>
                <li>Ouvrez le menu du navigateur (<b>⋮</b> en haut à droite).</li>
                <li>Choisissez <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b>.</li>
                <li>Unizib apparaît avec vos applis et s'ouvre en plein écran.</li>
              </ol>
            )}
            <button className="btn btn-primary" onClick={() => setHelp(false)}>Compris</button>
          </div>
        </div>
      )}
    </>
  )
}
