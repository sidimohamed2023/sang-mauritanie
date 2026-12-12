// Meilleurs scores enregistrés dans le navigateur (localStorage).
const KEY = 'unizib-scores'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function getBest(game) {
  return readAll()[game] ?? null
}

// lowerIsBetter : true pour les jeux où moins = mieux (coups, essais)
export function saveBest(game, value, lowerIsBetter = false) {
  const all = readAll()
  const prev = all[game]
  const better = prev == null || (lowerIsBetter ? value < prev : value > prev)
  if (better) {
    all[game] = value
    try {
      localStorage.setItem(KEY, JSON.stringify(all))
    } catch {
      /* stockage indisponible */
    }
  }
  return better ? value : prev
}
