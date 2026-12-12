const bars = [40, 65, 50, 80, 60, 90, 72, 95]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <span className="badge"><span className="badge-dot" /> Nouveau · Version 0.1</span>
        <h1>Tout ce qu'il vous faut, <span>simplement.</span></h1>
        <p>Unizib réunit vos outils dans une interface claire et rapide. Moins de bruit, plus d'efficacité.</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">Commencer gratuitement →</a>
          <a href="#fonctionnalites" className="btn btn-ghost">Découvrir</a>
        </div>

        <div className="preview">
          <div className="preview-inner">
            <div className="preview-bar"><i /><i /><i /></div>
            <div className="preview-body">
              <div className="preview-side">
                <div /><div /><div /><div /><div />
              </div>
              <div className="preview-main">
                <div className="stat"><small>Utilisateurs</small><strong>1 248</strong></div>
                <div className="stat"><small>Projets</small><strong>86</strong></div>
                <div className="stat"><small>Satisfaction</small><strong>98 %</strong></div>
                <div className="chart">
                  {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
