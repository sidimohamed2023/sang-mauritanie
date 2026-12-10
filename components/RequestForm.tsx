"use client";

import { useState, type FormEvent } from "react";
import { HOPITAUX, REGEX_TELEPHONE } from "@/lib/constants";
import { getSupabase } from "@/lib/supabase";
import BloodGroupGrid from "./BloodGroupGrid";
import CitySelect from "./CitySelect";
import PhoneInput from "./PhoneInput";
import { IconeMoins, IconePlus, IconeRetour } from "./Icons";

type Props = {
  onAnnuler: () => void;
  onPublie: () => void;
};

type Erreurs = Partial<Record<"hopital" | "ville" | "groupe" | "telephone", string>>;

const CHAMP =
  "h-14 w-full rounded-[10px] border bg-white px-4 text-base outline-none focus:border-rouge";

export default function RequestForm({ onAnnuler, onPublie }: Props) {
  const [hopital, setHopital] = useState("");
  const [ville, setVille] = useState("");
  const [groupe, setGroupe] = useState<string | null>(null);
  const [poches, setPoches] = useState(1);
  const [telephone, setTelephone] = useState("");
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [erreurGlobale, setErreurGlobale] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  function valider(): Erreurs {
    const e: Erreurs = {};
    if (hopital.trim().length < 2) e.hopital = "Indiquez le nom de l'hôpital.";
    if (!ville) e.ville = "Choisissez la ville.";
    if (!groupe) e.groupe = "Choisissez le groupe sanguin demandé.";
    if (!REGEX_TELEPHONE.test(telephone))
      e.telephone = "Le numéro doit avoir 8 chiffres et commencer par 2, 3 ou 4.";
    return e;
  }

  async function publier(evenement: FormEvent) {
    evenement.preventDefault();
    if (envoi) return;
    const e = valider();
    setErreurs(e);
    setErreurGlobale(null);
    if (Object.keys(e).length > 0) return;

    setEnvoi(true);
    try {
      const supabase = getSupabase();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        setErreurGlobale("Votre session a expiré. Reconnectez-vous pour publier la demande.");
        setEnvoi(false);
        return;
      }
      const { error } = await supabase.from("demandes").insert({
        user_id: session.user.id,
        hopital: hopital.trim(),
        ville,
        groupe_sanguin: groupe,
        nombre_poches: poches,
        telephone_contact: telephone,
      });
      if (error) throw error;
      onPublie();
    } catch {
      setErreurGlobale("La demande n'a pas pu être publiée. Vérifiez votre connexion et réessayez.");
      setEnvoi(false);
    }
  }

  return (
    <form onSubmit={publier} noValidate className="mt-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAnnuler}
          aria-label="Retour à la liste des demandes"
          className="-ms-3 grid size-12 place-items-center rounded-[10px]"
        >
          <IconeRetour className="size-6" />
        </button>
        <h1 className="text-xl font-medium">Publier une demande</h1>
      </div>

      <label htmlFor="hopital" className="mt-4 mb-2 block font-medium">
        Hôpital
      </label>
      <input
        id="hopital"
        list="liste-hopitaux"
        value={hopital}
        onChange={(e) => setHopital(e.target.value)}
        placeholder="Nom de l'hôpital"
        aria-invalid={!!erreurs.hopital || undefined}
        className={`${CHAMP} ${erreurs.hopital ? "border-rouge" : "border-bordure"}`}
      />
      <datalist id="liste-hopitaux">
        {HOPITAUX.map((h) => (
          <option key={h} value={h} />
        ))}
      </datalist>
      <div className="sans-barre -mx-5 mt-2 flex gap-2 overflow-x-auto px-5">
        {HOPITAUX.filter((h) => h !== hopital).map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => setHopital(h)}
            className="min-h-12 shrink-0 rounded-[20px] bg-gris-clair px-3.5 text-sm text-texte-2"
          >
            {h}
          </button>
        ))}
      </div>
      {erreurs.hopital && <p className="mt-1.5 text-sm text-rouge">{erreurs.hopital}</p>}

      <label htmlFor="ville-demande" className="mt-5 mb-2 block font-medium">
        Ville
      </label>
      <CitySelect id="ville-demande" value={ville} onChange={setVille} erreur={!!erreurs.ville} />
      {erreurs.ville && <p className="mt-1.5 text-sm text-rouge">{erreurs.ville}</p>}

      <p className="mt-5 mb-2 font-medium">Groupe sanguin demandé</p>
      <BloodGroupGrid value={groupe} onChange={setGroupe} label="Groupe sanguin demandé" />
      {erreurs.groupe && <p className="mt-1.5 text-sm text-rouge">{erreurs.groupe}</p>}

      <p className="mt-5 mb-2 font-medium" id="label-poches">
        Nombre de poches
      </p>
      <div className="flex gap-2.5" role="group" aria-labelledby="label-poches">
        <button
          type="button"
          onClick={() => setPoches((p) => Math.max(1, p - 1))}
          disabled={poches <= 1}
          aria-label="Une poche de moins"
          className="grid size-14 place-items-center rounded-[10px] border border-bordure text-rouge disabled:text-bordure"
        >
          <IconeMoins className="size-6" />
        </button>
        <p className="grid h-14 flex-1 place-items-center rounded-[10px] bg-gris-clair" aria-live="polite">
          <span>
            <span className="text-xl font-medium">{poches}</span> {poches > 1 ? "poches" : "poche"}
          </span>
        </p>
        <button
          type="button"
          onClick={() => setPoches((p) => Math.min(20, p + 1))}
          disabled={poches >= 20}
          aria-label="Une poche de plus"
          className="grid size-14 place-items-center rounded-[10px] border border-bordure text-rouge disabled:text-bordure"
        >
          <IconePlus className="size-6" />
        </button>
      </div>

      <label htmlFor="telephone-demande" className="mt-5 mb-2 block font-medium">
        Téléphone à appeler
      </label>
      <PhoneInput
        id="telephone-demande"
        value={telephone}
        onChange={setTelephone}
        erreur={!!erreurs.telephone}
      />
      {erreurs.telephone && <p className="mt-1.5 text-sm text-rouge">{erreurs.telephone}</p>}

      {erreurGlobale && (
        <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce">{erreurGlobale}</p>
      )}

      <button
        type="submit"
        disabled={envoi}
        className="mt-6 min-h-14 w-full rounded-[10px] bg-rouge font-medium text-white disabled:opacity-60"
      >
        {envoi ? "Publication…" : "Publier la demande"}
      </button>
    </form>
  );
}
