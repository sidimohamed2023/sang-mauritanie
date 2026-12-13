import { useEffect, useState } from 'react'

// Petite navigation par l'adresse : #/  #/sujet/ecommerce  #/quiz  #/memo
export function useRoute() {
  const lire = () => window.location.hash.replace(/^#\/?/, '')
  const [route, setRoute] = useState(lire)
  useEffect(() => {
    const onHash = () => {
      setRoute(lire())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

// Questions déjà révisées, gardées dans le navigateur.
const CLE = 'etudier-vu'

export function lireVu() {
  try {
    return JSON.parse(localStorage.getItem(CLE)) || {}
  } catch {
    return {}
  }
}

export function useVu() {
  const [vu, setVu] = useState(lireVu)
  const marquer = (cle) => {
    setVu((avant) => {
      if (avant[cle]) return avant
      const apres = { ...avant, [cle]: true }
      try {
        localStorage.setItem(CLE, JSON.stringify(apres))
      } catch {
        // le navigateur refuse : la progression n'est pas gardée
      }
      return apres
    })
  }
  return [vu, marquer]
}
