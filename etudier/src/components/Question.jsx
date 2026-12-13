import { useState } from 'react'
import CodeBlock from './CodeBlock.jsx'

// Une question avec sa correction cachée derrière un bouton.
export default function Question({ numero, question, vu, onVoir, etiquette, classe = '' }) {
  const [ouvert, setOuvert] = useState(false)

  const basculer = () => {
    if (!ouvert && onVoir) onVoir()
    setOuvert(!ouvert)
  }

  return (
    <article className={`carte question ${classe}`}>
      {etiquette && <p className="etiquette">{etiquette}</p>}
      <div className="tete">
        <span className={vu ? 'numero vu' : 'numero'} aria-label={vu ? `Question ${numero}, déjà révisée` : `Question ${numero}`}>
          {numero}
        </span>
        <p className="texte">{question.q}</p>
      </div>

      {ouvert ? (
        <>
          <CodeBlock code={question.code} />
          <p className="explication">{question.explication}</p>
          {question.resultat && (
            <div className="resultat">
              <p className="sous" style={{ marginBottom: 6, fontWeight: 600 }}>Résultat</p>
              <pre>{question.resultat}</pre>
            </div>
          )}
        </>
      ) : (
        <p className="explication">Essaie d’abord seul, puis ouvre la correction.</p>
      )}

      <div>
        <button type="button" className={ouvert ? 'bouton secondaire' : 'bouton'} onClick={basculer} aria-expanded={ouvert}>
          {ouvert ? 'Masquer la correction' : 'Voir la correction'}
        </button>
      </div>
    </article>
  )
}
