import { sujets } from '../data/sujets.js'
import Question from '../components/Question.jsx'

export default function Sujet({ id, vu, marquer }) {
  const sujet = sujets.find((s) => s.id === id)

  if (!sujet) {
    return (
      <section className="section">
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h1 style={{ fontSize: 32 }}>Sujet introuvable</h1>
          <div>
            <a href="#/" className="bouton">Retour aux sujets</a>
          </div>
        </div>
      </section>
    )
  }

  const faits = sujet.questions.filter((_, i) => vu[`${sujet.id}-${i}`]).length

  return (
    <section className="section monter">
      <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 900 }}>
        <a href="#/" style={{ fontWeight: 600, textDecoration: 'none' }}>← Tous les sujets</a>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="badge" style={{ alignSelf: 'flex-start' }}>{sujet.collections}</span>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 42px)' }}>{sujet.titre}</h1>
          <p className="explication">
            {sujet.questions.length} questions · {faits} déjà révisées
          </p>
        </div>

        <details className="carte donnees">
          <summary>Voir les données de l’énoncé</summary>
          <div className="resultat" style={{ marginTop: 12 }}>
            <pre>{sujet.donnees}</pre>
          </div>
        </details>

        {sujet.questions.map((q, i) => {
          const cle = `${sujet.id}-${i}`
          return <Question key={cle} numero={i + 1} question={q} vu={vu[cle]} onVoir={() => marquer(cle)} />
        })}

        <div>
          <a href="#/quiz" className="bouton">Passer au quiz</a>
        </div>
      </div>
    </section>
  )
}
