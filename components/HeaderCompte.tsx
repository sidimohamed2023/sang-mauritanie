"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";
import { IconeUtilisateur } from "./Icons";

/** Icône « profil » en haut à droite, visible seulement quand l'utilisateur est connecté. */
export default function HeaderCompte() {
  const [connecte, setConnecte] = useState(false);

  useEffect(() => {
    let supabase: ReturnType<typeof getSupabase>;
    try {
      supabase = getSupabase();
    } catch {
      return;
    }
    supabase.auth.getSession().then(({ data }) => setConnecte(!!data.session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_evenement, session) => setConnecte(!!session));
    return () => subscription.unsubscribe();
  }, []);

  if (!connecte) return null;

  return (
    <Link
      href="/profil"
      aria-label="Mon profil donneur"
      className="grid size-12 place-items-center rounded-full bg-rouge-clair text-rouge-fonce"
    >
      <IconeUtilisateur className="size-6" />
    </Link>
  );
}
