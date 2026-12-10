/**
 * N'accepte que des chemins internes (« /urgences », « /profil »…), jamais une adresse d'un autre site.
 * Refuse « //site.com » et « /\site.com », que les navigateurs traitent comme des adresses externes.
 */
export function cheminInterne(valeur: string | null | undefined): string | null {
  if (!valeur || !valeur.startsWith("/")) return null;
  if (valeur.startsWith("//") || valeur.startsWith("/\\")) return null;
  return valeur;
}

/** Adresse du site pour le lien de l'email : NEXT_PUBLIC_SITE_URL, sinon l'adresse actuelle. */
export function urlDuSite(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
  return url.replace(/\/+$/, "");
}
