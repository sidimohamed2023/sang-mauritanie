const features = [
  { icon: '⚡', title: 'Rapide', text: 'Une interface légère qui se charge en un instant, sur ordinateur comme sur mobile.' },
  { icon: '✦', title: 'Simple', text: 'Un design épuré, sans distraction, pour aller droit à l\'essentiel.' },
  { icon: '🔒', title: 'Sécurisé', text: 'Vos données restent protégées et sous votre contrôle.' },
  { icon: '📱', title: 'Responsive', text: 'Parfaitement adapté à toutes les tailles d\'écran.' },
  { icon: '🤝', title: 'Collaboratif', text: 'Travaillez en équipe et partagez en un clic.' },
  { icon: '🌍', title: 'Accessible', text: 'Disponible partout, à tout moment, depuis votre navigateur.' },
]

export default function Features() {
  return (
    <section id="fonctionnalites" className="section section-soft">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Fonctionnalités</span>
          <h2>Pensé pour être simple</h2>
          <p>Tout ce dont vous avez besoin, rien de superflu.</p>
        </div>
        <div className="grid-3">
          {features.map((f) => (
            <div className="card" key={f.title}>
              <div className="card-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
