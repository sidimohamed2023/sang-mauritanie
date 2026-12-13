import { useState } from 'react'
import { sujets } from '../data/sujets.js'
import { quiz } from '../data/quiz.js'
import { memo } from '../data/memo.js'
import Question from '../components/Question.jsx'
import QuizQuestion from '../components/QuizQuestion.jsx'

// L'exercice et la question du jour changent chaque jour.
function duJour(liste) {
  const jour = Math.floor(Date.now() / 86400000)
  return liste[jour % liste.length]
}

export default function Home({ vu, marquer }) {
  const toutes = sujets.flatMap((s) => s.questions.map((q, i) => ({ ...q, cle: `${s.id}-${i}`, sujet: s.titre })))
  const exercice = duJour(toutes)
  const questionQuiz = duJour(quiz)
  const [choisi, setChoisi] = useState(null)

  return (
    <>
      <section className="section intro monter">
        <div className="conteneur">
          <span className="badge">NoSQL · MongoDB</span>
          <h1>Prépare ton examen NoSQL, sujet par sujet.</h1>
          <p>Des sujets d’examen corrigés et expliqués, un quiz pour te tester et un aide-mémoire des opérateurs d’agrégation.</p>
        </div>
      </section>

      <section className="monter" style={{ animationDelay: '0.15s', paddingBottom: 56 }}>
        <div className="conteneur">
          <h2 className="titre-section">Sujets corrigés</h2>
          <div className="grille">
            {sujets.map((s) => {
              const faits = s.questions.filter((_, i) => vu[`${s.id}-${i}`]).length
              const pourcent = Math.round((faits / s.questions.length) * 100)
              return (
                <a key={s.id} href={`#/sujet/${s.id}`} className="carte soulever">
                  <h3>{s.titre}</h3>
                  <span className="sous">
                    {s.collections} · {s.questions.length} questions
                  </span>
                  <span className="puces">
                    {s.operateurs.map((o) => (
                      <span key={o} className="puce">{o}</span>
                    ))}
                  </span>
                  <span className="sous" style={{ marginTop: 4 }}>
                    {faits} / {s.questions.length} révisées
                  </span>
                  <span className="progression" aria-hidden="true">
                    <span style={{ width: `${pourcent}%` }} />
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bande monter" style={{ animationDelay: '0.3s' }}>
        <div className="conteneur grille-large">
          <Question
            numero="★"
            question={exercice}
            vu={vu[exercice.cle]}
            onVoir={() => marquer(exercice.cle)}
            etiquette={`Exercice du jour · ${exercice.sujet}`}
            classe="soulever"
          />
          <div className="carte soulever" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p className="etiquette">Quiz rapide · NoSQL</p>
            <QuizQuestion question={questionQuiz} choisi={choisi} onChoisir={setChoisi} />
            <div style={{ marginTop: 'auto' }}>
              <a href="#/quiz" className="bouton secondaire">Faire le quiz complet ({quiz.length} questions)</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section monter" style={{ animationDelay: '0.45s' }}>
        <div className="conteneur">
          <h2 className="titre-section">Aide-mémoire</h2>
          <div className="grille">
            {memo.slice(0, 6).map((m) => (
              <div key={m.op} className="carte soulever" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="mono" style={{ color: 'var(--bleu-fonce)', fontWeight: 500, fontSize: 17 }}>{m.op}</span>
                <span className="explication">{m.def}</span>
                <code className="memo-code">{m.code}</code>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <a href="#/memo" className="bouton secondaire">Tout l’aide-mémoire</a>
          </div>
        </div>
      </section>
    </>
  )
}
