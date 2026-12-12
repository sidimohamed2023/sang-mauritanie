const steps = [
  { title: 'Créez votre compte', text: 'Inscrivez-vous en quelques secondes avec votre email.' },
  { title: 'Personnalisez', text: 'Configurez votre espace selon vos besoins.' },
  { title: 'Lancez-vous', text: 'Commencez à utiliser Unizib immédiatement.' },
]

export default function Steps() {
  return (
    <section id="comment" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Comment ça marche</span>
          <h2>Prêt en trois étapes</h2>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
