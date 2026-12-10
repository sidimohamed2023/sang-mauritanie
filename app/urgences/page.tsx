"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RequestCard from "@/components/RequestCard";
import RequestForm from "@/components/RequestForm";
import { IconePlus } from "@/components/Icons";
import { DonorCardSquelette } from "@/components/DonorCard";
import { GROUPES_SANGUINS } from "@/lib/constants";
import { getSupabase, type Demande } from "@/lib/supabase";

const QUARANTE_HUIT_HEURES = 48 * 60 * 60 * 1000;

export default function UrgencesPage() {
  const router = useRouter();
  const [demandes, setDemandes] = useState<Demande[]>([]);
  const [filtre, setFiltre] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [formOuvert, setFormOuvert] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [maintenant, setMaintenant] = useState(() => Date.now());

  const charger = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      const depuis = new Date(Date.now() - QUARANTE_HUIT_HEURES).toISOString();
      let requete = getSupabase()
        .from("demandes")
        .select("*")
        .gt("created_at", depuis)
        .order("created_at", { ascending: false })
        .limit(100);
      if (filtre) requete = requete.eq("groupe_sanguin", filtre);
      const { data, error } = await requete;
      if (error) throw error;
      setDemandes(data ?? []);
      setMaintenant(Date.now());
    } catch {
      setErreur("Impossible de charger les demandes. Vérifiez votre connexion et réessayez.");
    } finally {
      setChargement(false);
    }
  }, [filtre]);

  useEffect(() => {
    if (!formOuvert) charger();
  }, [charger, formOuvert]);

  /** Publier demande d'être connecté : sinon, passage par la page de connexion puis retour ici. */
  const ouvrirFormulaire = useCallback(async () => {
    setConfirmation(false);
    try {
      const {
        data: { session },
      } = await getSupabase().auth.getSession();
      if (!session) {
        router.push(`/connexion?next=${encodeURIComponent("/urgences?publier=1")}`);
        return;
      }
      setFormOuvert(true);
    } catch {
      setErreur("Impossible de vérifier votre connexion. Réessayez.");
    }
  }, [router]);

  // Retour de la connexion avec « ?publier=1 » : on ouvre directement le formulaire.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("publier") === "1") {
      router.replace("/urgences");
      ouvrirFormulaire();
    }
  }, [ouvrirFormulaire, router]);

  if (formOuvert) {
    return (
      <RequestForm
        onAnnuler={() => setFormOuvert(false)}
        onPublie={() => {
          setFormOuvert(false);
          setFiltre("");
          setConfirmation(true);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <section>
      <h1 className="mt-5 text-[26px] font-medium leading-tight">Demandes urgentes</h1>
      <p className="mt-2 text-texte-2">Familles et hôpitaux qui cherchent du sang en ce moment</p>

      <button
        type="button"
        onClick={ouvrirFormulaire}
        className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-[10px] bg-rouge text-lg font-medium text-white"
      >
        <IconePlus className="size-6" />
        Publier une demande
      </button>

      {confirmation && (
        <p className="mt-4 rounded-[10px] bg-vert-clair p-3.5 text-sm text-vert" role="status">
          Votre demande est publiée. Elle reste visible pendant 48 heures.
        </p>
      )}

      <div
        className="sans-barre -mx-5 mt-5 flex gap-2 overflow-x-auto px-5"
        role="group"
        aria-label="Filtrer par groupe sanguin"
      >
        {["", ...GROUPES_SANGUINS].map((g) => {
          const actif = g === filtre;
          return (
            <button
              key={g || "tous"}
              type="button"
              aria-pressed={actif}
              onClick={() => setFiltre(g)}
              className={`min-h-12 shrink-0 rounded-[20px] border px-4 font-medium ${
                actif ? "border-texte bg-texte text-white" : "border-bordure bg-white text-texte"
              }`}
            >
              {g || "Tous"}
            </button>
          );
        })}
      </div>

      {erreur && <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce">{erreur}</p>}

      <div className="mt-4 space-y-3">
        {chargement ? (
          <>
            <DonorCardSquelette />
            <DonorCardSquelette />
          </>
        ) : (
          !erreur &&
          (demandes.length === 0 ? (
            <p className="rounded-[10px] border border-bordure p-5 text-center text-texte-2">
              Aucune demande urgente en cours.
            </p>
          ) : (
            demandes.map((d) => <RequestCard key={d.id} demande={d} maintenant={maintenant} />)
          ))
        )}
      </div>
    </section>
  );
}
