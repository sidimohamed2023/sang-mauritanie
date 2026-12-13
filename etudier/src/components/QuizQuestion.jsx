// Une question de QCM. "choisi" = index choisi, ou null.
export default function QuizQuestion({ question, choisi, onChoisir }) {
  const repondu = choisi !== null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ fontSize: 22, lineHeight: 1.25 }}>{question.q}</h2>
      <div role="group" aria-label="Réponses" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {question.choix.map((texte, i) => {
          let classe = 'choix'
          let suffixe = ''
          if (repondu && i === question.bonne) {
            classe += ' bonne'
            suffixe = ' ✓ Bonne réponse'
          } else if (repondu && i === choisi) {
            classe += ' mauvaise'
            suffixe = ' ✗ Pas tout à fait'
          }
          if (texte.startsWith('$') || texte.startsWith('db.')) classe += ' mono'
          return (
            <button key={i} type="button" className={classe} disabled={repondu} onClick={() => onChoisir(i)}>
              {texte}
              {suffixe}
            </button>
          )
        })}
      </div>
      {repondu && (
        <p role="status" className="explication">
          {question.explication}
        </p>
      )}
    </div>
  )
}
