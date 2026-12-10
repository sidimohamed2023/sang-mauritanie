import { NextResponse, type NextRequest } from "next/server";
import { cheminInterne } from "@/lib/redirection";
import { createClientServeur } from "@/lib/supabase-serveur";

/** Reçoit le clic sur le lien de l'email, ouvre la session (PKCE), puis redirige. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = cheminInterne(searchParams.get("next"));

  const versConnexion = NextResponse.redirect(
    `${origin}/connexion?erreur=lien-expire${next ? `&next=${encodeURIComponent(next)}` : ""}`,
  );

  // Lien expiré ou déjà utilisé : Supabase renvoie une erreur au lieu d'un code.
  if (!code || searchParams.get("error")) return versConnexion;

  const supabase = await createClientServeur();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return versConnexion;

  // Venu d'une autre page (ex. « Publier une urgence ») : on l'y ramène.
  if (next && next !== "/inscription") return NextResponse.redirect(`${origin}${next}`);

  // Sinon : profil s'il a déjà une fiche donneur, formulaire sinon.
  const { data: fiche } = await supabase.from("donneurs").select("id").eq("user_id", data.user.id).maybeSingle();
  return NextResponse.redirect(`${origin}${fiche ? "/profil" : "/inscription"}`);
}
