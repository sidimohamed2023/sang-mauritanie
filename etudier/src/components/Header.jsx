export default function Header({ route }) {
  const page = route.split('/')[0]
  const lien = (href, nom, actif) => (
    <a href={href} className={actif ? 'actif' : undefined} aria-current={actif ? 'page' : undefined}>
      {nom}
    </a>
  )

  return (
    <header className="entete">
      <div className="conteneur">
        <a href="#/" className="logo">
          <svg className="flotter" aria-hidden="true" width="32" height="32" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#2B54D6" />
            <path
              d="M9 11.5c2.5-1.3 5-1.3 7 0v10c-2-1.3-4.5-1.3-7 0z M23 11.5c-2.5-1.3-5-1.3-7 0v10c2-1.3 4.5-1.3 7 0z"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          <span>Étudier</span>
        </a>
        <nav className="nav" aria-label="Navigation principale">
          {lien('#/', 'Sujets corrigés', page === '' || page === 'sujet')}
          {lien('#/quiz', 'Quiz', page === 'quiz')}
          {lien('#/memo', 'Aide-mémoire', page === 'memo')}
        </nav>
      </div>
    </header>
  )
}
