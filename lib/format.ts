/** Garde uniquement les chiffres, 8 au maximum. */
export function nettoyerTelephone(valeur: string): string {
  return valeur.replace(/\D/g, "").slice(0, 8);
}

/** "22456789" → "22 45 67 89" */
export function formatTelephone(telephone: string): string {
  return telephone.replace(/(\d{2})(?=\d)/g, "$1 ");
}

/** "il y a 25 min", "il y a 3 h"… */
export function tempsEcoule(dateIso: string, maintenant: number = Date.now()): string {
  const minutes = Math.max(0, Math.floor((maintenant - new Date(dateIso).getTime()) / 60000));
  if (minutes < 1) return "à l'instant";
  if (minutes < 60) return `il y a ${minutes} min`;
  return `il y a ${Math.floor(minutes / 60)} h`;
}

/** ["A+", "A-", "O+"] → "A+, A- et O+" */
export function listeFr(elements: string[], conjonction = "et"): string {
  if (elements.length <= 1) return elements.join("");
  return `${elements.slice(0, -1).join(", ")} ${conjonction} ${elements[elements.length - 1]}`;
}
