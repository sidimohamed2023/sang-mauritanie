import { getSupabase } from "./supabase";
import { urlDuSite } from "./redirection";

export const CLE_EMAIL = "sang-connexion-email";
export const CLE_NEXT = "sang-connexion-next";

export const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Envoie le lien magique. Renvoie null si tout va bien, sinon le message d'erreur à afficher. */
export async function envoyerLienMagique(email: string, next: string | null): Promise<string | null> {
  try {
    const retour = `${urlDuSite()}/auth/callback${next ? `?next=${encodeURIComponent(next)}` : ""}`;
    const { error } = await getSupabase().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: retour, shouldCreateUser: true },
    });
    if (!error) return null;
    if (error.status === 429 || error.code?.includes("rate_limit")) {
      return "Trop de tentatives. Réessayez dans quelques minutes.";
    }
    return "L'envoi a échoué. Vérifiez votre connexion et réessayez.";
  } catch {
    return "L'envoi a échoué. Vérifiez votre connexion et réessayez.";
  }
}
