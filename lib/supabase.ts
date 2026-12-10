import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type Donneur = {
  id: string;
  nom: string;
  telephone: string;
  groupe_sanguin: string;
  ville: string;
};

export type Demande = {
  id: string;
  hopital: string;
  ville: string;
  groupe_sanguin: string;
  nombre_poches: number;
  telephone_contact: string;
  created_at: string;
};

let client: SupabaseClient | null = null;

/** Client créé à la demande, pour que `npm run build` passe même sans variables d'environnement. */
export function getSupabase(): SupabaseClient {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const cle = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !cle) {
      throw new Error("Variables Supabase manquantes : copiez .env.example vers .env.local.");
    }
    client = createClient(url, cle, { auth: { persistSession: false } });
  }
  return client;
}
