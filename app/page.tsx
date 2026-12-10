"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BloodGroupGrid from "@/components/BloodGroupGrid";
import CitySelect from "@/components/CitySelect";
import DonorCard, { DonorCardSquelette } from "@/components/DonorCard";
import { IconeInfo } from "@/components/Icons";
import { donneursCompatibles } from "@/lib/compatibilite";
import { listeFr } from "@/lib/format";
import { getSupabase, type Donneur } from "@/lib/supabase";

export default function ChercherPage() {
  const [groupe, setGroupe] = useState<string | null>(null);
  const [ville, setVille] = useState("");
  const [donneurs, setDonneurs] = useState<Donneur[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    let annule = false;

    async function charger() {
      setChargement(true);
      setErreur(null);
      try {
        const supabase = getSupabase();
        if (!groupe) {
          // Aucun groupe choisi : on affiche seulement le nombre de donneurs disponibles.
          let requete = supabase
            .from("donneurs")
            .select("id", { count: "exact", head: true })
            .eq("disponible", true);
          if (ville) requete = requete.eq("ville", ville);
          const { count, error } = await requete;
          if (error) throw error;
          if (!annule) {
            setDonneurs([]);
            setTotal(count ?? 0);
          }
        } else {
          let requete = supabase
            .from("donneurs")
            .select("id, nom, telephone, groupe_sanguin, ville")
            .eq("disponible", true)
            .in("groupe_sanguin", donneursCompatibles(groupe))
            .order("created_at", { ascending: false })
            .limit(200);
          if (ville) requete = requete.eq("ville", ville);
          const { data, error } = await requete;
          if (error) throw error;
          if (!annule) {
            setDonneurs(data ?? []);
            setTotal(data?.length ?? 0);
          }
        }
      } catch {
        if (!annule) setErreur("Impossible de charger les donneurs. Vérifiez votre connexion et réessayez.");
      } finally {
        if (!annule) setChargement(false);
      }
    }

    charger();
    return () => {
      annule = true;
    };
  }, [groupe, ville]);

  const compatibles = groupe ? donneursCompatibles(groupe) : [];
  // Même groupe d'abord, puis les autres groupes compatibles dans l'ordre du tableau.
  const memeGroupe = donneurs.filter((d) => d.groupe_sanguin === groupe);
  const autres = donneurs
    .filter((d) => d.groupe_sanguin !== groupe)
    .sort((a, b) => compatibles.indexOf(a.groupe_sanguin) - compatibles.indexOf(b.groupe_sanguin));

  return (
    <section>
      <h1 className="mt-5 text-[26px] font-medium leading-tight">Quel groupe sanguin cherchez-vous ?</h1>
      <p className="mt-2 text-texte-2">Touchez le groupe sanguin du malade</p>

      <div className="mt-5">
        <BloodGroupGrid value={groupe} onChange={setGroupe} label="Groupe sanguin du malade" />
      </div>

      <div className="mt-4">
        <CitySelect value={ville} onChange={setVille} avecToutes />
      </div>

      {groupe && (
        <div className="mt-4 rounded-[10px] border border-rouge/20 bg-rouge-clair/60 p-3.5">
          <p className="flex items-start gap-2 text-sm text-rouge-fonce">
            <IconeInfo className="mt-px size-5 shrink-0 text-rouge" />
            <span>
              Un malade <span className="font-medium">{groupe}</span> peut recevoir du sang{" "}
              <span className="sr-only">{listeFr(compatibles, "ou")}</span>
              <span aria-hidden="true">:</span>
            </span>
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5 ps-7" aria-hidden="true">
            {compatibles.map((g) => (
              <li
                key={g}
                className="rounded-[20px] border border-rouge/30 bg-white px-3 py-0.5 text-sm font-medium text-rouge-fonce"
              >
                {g}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-5" aria-live="polite">
        {total === null ? (
          <span className="text-texte-2">Chargement…</span>
        ) : (
          <>
            <span className="font-medium">
              {total} donneur{total > 1 ? "s" : ""}
            </span>{" "}
            disponible{total > 1 ? "s" : ""}
            {ville ? ` à ${ville}` : ""}
          </>
        )}
      </p>

      {erreur && <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce">{erreur}</p>}

      {groupe && chargement && (
        <div className="mt-4 space-y-3">
          <DonorCardSquelette />
          <DonorCardSquelette />
          <DonorCardSquelette />
        </div>
      )}

      {groupe && !chargement && !erreur && donneurs.length === 0 && (
        <div className="mt-4 rounded-[10px] border border-bordure p-5 text-center">
          <p>
            Aucun donneur trouvé{ville ? ` à ${ville}` : ""}. Essayez « Toutes les villes » ou publiez une demande
            urgente.
          </p>
          <Link
            href="/urgences"
            className="mt-4 flex min-h-12 items-center justify-center rounded-[10px] bg-rouge font-medium text-white"
          >
            Publier une demande urgente
          </Link>
        </div>
      )}

      {groupe && !chargement && memeGroupe.length > 0 && (
        <>
          <h2 className="mt-5 mb-2 text-sm font-medium text-texte-2">Même groupe · {groupe}</h2>
          <div className="space-y-3">
            {memeGroupe.map((d) => (
              <DonorCard key={d.id} donneur={d} groupeMalade={groupe} villeRecherche={ville} />
            ))}
          </div>
        </>
      )}

      {groupe && !chargement && autres.length > 0 && (
        <>
          <h2 className="mt-6 mb-2 text-sm font-medium text-texte-2">Autres groupes compatibles</h2>
          <div className="space-y-3">
            {autres.map((d) => (
              <DonorCard key={d.id} donneur={d} groupeMalade={groupe} villeRecherche={ville} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
