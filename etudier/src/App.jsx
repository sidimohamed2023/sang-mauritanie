import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Sujet from './pages/Sujet.jsx'
import Quiz from './pages/Quiz.jsx'
import Memo from './pages/Memo.jsx'
import { useRoute, useVu } from './lib.js'

export default function App() {
  const route = useRoute()
  const [vu, marquer] = useVu()
  const [page, param] = route.split('/')

  let contenu
  if (page === 'sujet') contenu = <Sujet id={param} vu={vu} marquer={marquer} />
  else if (page === 'quiz') contenu = <Quiz />
  else if (page === 'memo') contenu = <Memo />
  else contenu = <Home vu={vu} marquer={marquer} />

  return (
    <>
      <Header route={route} />
      <main>{contenu}</main>
      <footer className="pied">
        <div className="conteneur">
          <span>
            <strong style={{ color: 'var(--encre)', fontFamily: 'var(--titre)' }}>Étudier</strong> · Réviser simplement, avec des corrections expliquées.
          </span>
          <span>© 2026 Étudier</span>
        </div>
      </footer>
    </>
  )
}
