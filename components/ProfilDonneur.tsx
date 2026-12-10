"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatTelephone } from "@/lib/format";
import { getSupabase } from "@/lib/supabase";
import BloodBadge from "./BloodBadge";
import { IconePin } from "./Icons";

export type FicheDonneur = {
  id: string;
  nom: string;
  telephone: string;
  groupe_sanguin: string;
  ville: string;
  disponible: boolean;
};

export default function ProfilDonneur({ fiche }: { fiche: FicheDonneur }) {
  const router = useRouter();
  const [disponible, setDisponible] = useState(fiche.disponible);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [deconnexion, setDeconnexion] = useState(false);

  async function basculer() {
    if (enCours) return;
    const valeur = !disponible;
    setDisponible(valeur); // affichage immédiat, annulé en cas d'échec
    setEnCours(true);
    setErreur(null);
    try {
      const { error } = await getSupabase().from("donneurs").update({ disponible: valeur }).eq("id", fiche.id);
      if (error) throw error;
    } catch {
      setDisponible(!valeur);
      setErreur("La modification n'a pas pu être enregistrée. Vérifiez votre connexion et réessayez.");
    } finally {
      setEnCours(false);
    }
  }

  async function seDeconnecter() {
    setDeconnexion(true);
    try {
      await getSupabase().auth.signOut();
    } finally {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <section>
      <h1 className="mt-5 text-[26px] font-medium leading-tight">Mon profil donneur</h1>

      <article className="mt-5 rounded-[10px] border border-bordure p-4">
        <div className="flex items-center gap-3">
          <BloodBadge groupe={fiche.groupe_sanguin} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-medium">{fiche.nom}</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm text-texte-2">
              <IconePin className="size-4" />
              {fiche.ville}
            </p>
          </div>
        </div>
        <div className="mt-3.5 flex items-center justify-between border-t border-bordure pt-3.5">
          <span className="text-texte-2">Téléphone</span>
          <span className="font-medium" dir="ltr">
            +222 {formatTelephone(fiche.telephone)}
          </span>
        </div>
      </article>

      <div className="mt-4 rounded-[10px] border border-bordure p-4">
        <button
          type="button"
          role="switch"
          aria-checked={disponible}
          onClick={basculer}
          disabled={enCours}
          className="flex min-h-14 w-full items-center justify-between gap-4 text-start"
        >
          <span className="text-[17px] font-medium">Je suis disponible pour donner</span>
          <span
            aria-hidden="true"
            className={`relative h-9 w-16 shrink-0 rounded-full transition-colors ${disponible ? "bg-vert" : "bg-bordure"}`}
          >
            <span
              className={`absolute top-1 size-7 rounded-full bg-white shadow transition-all ${
                disponible ? "start-8" : "start-1"
              }`}
            />
          </span>
        </button>
        <p className="mt-2 text-sm text-texte-2">
          {disponible ? (
            <span className="font-medium text-vert">Vous apparaissez dans les recherches. </span>
          ) : (
            <span className="font-medium text-rouge-fonce">Vous êtes masqué des recherches. </span>
          )}
          Si vous êtes indisponible, vous n&apos;apparaissez plus dans les recherches.
        </p>
      </div>

      {erreur && (
        <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce" role="alert">
          {erreur}
        </p>
      )}

      <button
        type="button"
        onClick={seDeconnecter}
        disabled={deconnexion}
        className="mt-6 min-h-14 w-full rounded-[10px] border border-bordure font-medium text-texte disabled:opacity-60"
      >
        {deconnexion ? "Déconnexion…" : "Se déconnecter"}
      </button>
    </section>
  );
}
