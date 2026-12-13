import { useState } from 'react'
import { quiz } from '../data/quiz.js'
import QuizQuestion from '../components/QuizQuestion.jsx'

export default function Quiz() {
  const [index, setIndex] = useState(0)
  const [choisi, setChoisi] = useState(null)
  const [score, setScore] = useState(0)
  const fini = index >= quiz.length

  const choisir = (i) => {
    setChoisi(i)
    if (i === quiz[index].bonne) setScore(score + 1)
  }

  const suivante = () => {
    setChoisi(null)
    setIndex(index + 1)
  }

  const recommencer = () => {
    setIndex(0)
    setChoisi(null)
    setScore(0)
  }

  return (
    <section className="section monter">
      <div className="conteneur" style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h1 style={{ fontSize: 'clamp(32px, 4vw, 42px)' }}>Quiz NoSQL</h1>
        <div className="carte" style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: 28 }}>
          {fini ? (
            <>
              <p className="etiquette">Quiz terminé</p>
              <h1 style={{ fontSize: 40 }}>
                {score} / {quiz.length}
              </h1>
              <p className="explication">
                {score === quiz.length
                  ? 'Parfait, tu maîtrises le sujet.'
                  : score >= quiz.length / 2
                    ? 'Bien joué. Relis l’aide-mémoire pour les questions manquées.'
                    : 'Continue : revois les sujets corrigés et l’aide-mémoire, puis réessaie.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="bouton" onClick={recommencer}>Recommencer</button>
                <a href="#/memo" className="bouton secondaire">Aide-mémoire</a>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <p className="etiquette">
                  Question {index + 1} / {quiz.length}
                </p>
                <p className="sous">Score : {score}</p>
              </div>
              <span className="progression" aria-hidden="true">
                <span style={{ width: `${(index / quiz.length) * 100}%` }} />
              </span>
              <QuizQuestion key={index} question={quiz[index]} choisi={choisi} onChoisir={choisir} />
              {choisi !== null && (
                <div>
                  <button type="button" className="bouton" onClick={suivante}>
                    {index + 1 < quiz.length ? 'Question suivante' : 'Voir mon score'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
