import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/** Client Supabase côté serveur (pages serveur et routes), qui lit la session dans les cookies. */
export async function createClientServeur() {
  // Lire les cookies en premier : la page devient dynamique et n'est jamais générée à la compilation.
  const magasin = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) {
    throw new Error("Variables Supabase manquantes : copiez .env.example vers .env.local.");
  }

  return createServerClient(url, cle, {
    cookies: {
      getAll() {
        return magasin.getAll();
      },
      setAll(aEcrire) {
        try {
          aEcrire.forEach(({ name, value, options }) => magasin.set(name, value, options));
        } catch {
          // Appelé depuis une page serveur : le proxy (proxy.ts) se charge de rafraîchir les cookies.
        }
      },
    },
  });
}
