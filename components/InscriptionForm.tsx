"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BloodBadge from "@/components/BloodBadge";
import BloodGroupGrid from "@/components/BloodGroupGrid";
import CitySelect from "@/components/CitySelect";
import PhoneInput from "@/components/PhoneInput";
import { IconeCheck, IconeCoeur, IconeWhatsApp } from "@/components/Icons";
import { receveursPossibles } from "@/lib/compatibilite";
import { REGEX_TELEPHONE } from "@/lib/constants";
import { formatTelephone, listeFr } from "@/lib/format";
import { getSupabase } from "@/lib/supabase";

type Erreurs = Partial<Record<"nom" | "telephone" | "groupe" | "ville" | "consentement", string>>;

type Inscrit = { nom: string; telephone: string; groupe: string; ville: string };

type Props = {
  /** Compte connecté : l'email s'affiche en lecture seule, l'identifiant relie la fiche au compte. */
  email: string;
  userId: string;
};

export default function InscriptionForm({ email, userId }: Props) {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [groupe, setGroupe] = useState<string | null>(null);
  const [ville, setVille] = useState("");
  const [consentement, setConsentement] = useState(false);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [erreurGlobale, setErreurGlobale] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [inscrit, setInscrit] = useState<Inscrit | null>(null);

  function valider(): Erreurs {
    const e: Erreurs = {};
    const n = nom.trim();
    if (n.length < 2 || n.length > 80) e.nom = "Entrez votre nom complet (2 à 80 caractères).";
    if (!REGEX_TELEPHONE.test(telephone))
      e.telephone = "Le numéro doit avoir 8 chiffres et commencer par 2, 3 ou 4.";
    if (!groupe) e.groupe = "Choisissez votre groupe sanguin.";
    if (!ville) e.ville = "Choisissez votre ville.";
    if (!consentement) e.consentement = "Vous devez accepter pour vous inscrire.";
    return e;
  }

  async function inscrire(evenement: FormEvent) {
    evenement.preventDefault();
    if (envoi) return;
    const e = valider();
    setErreurs(e);
    setErreurGlobale(null);
    if (Object.keys(e).length > 0 || !groupe) return;

    setEnvoi(true);
    try {
      const { error } = await getSupabase().from("donneurs").insert({
        nom: nom.trim(),
        telephone,
        groupe_sanguin: groupe,
        ville,
        consentement: true,
        user_id: userId,
      });
      if (error) {
        if (error.code === "23505" && error.message.includes("user_id")) {
          // Ce compte a déjà une fiche donneur.
          router.replace("/profil");
          return;
        }
        if (error.code === "23505") {
          setErreurs({ telephone: "Ce numéro est déjà inscrit." });
        } else {
          setErreurGlobale("L'inscription n'a pas pu être enregistrée. Vérifiez votre connexion et réessayez.");
        }
        setEnvoi(false);
        return;
      }
      setInscrit({ nom: nom.trim(), telephone, groupe, ville });
      window.scrollTo({ top: 0 });
    } catch {
      setErreurGlobale("L'inscription n'a pas pu être enregistrée. Vérifiez votre connexion et réessayez.");
      setEnvoi(false);
    }
  }

  if (inscrit) return <Confirmation inscrit={inscrit} />;

  return (
    <section>
      <h1 className="mt-5 text-[26px] font-medium leading-tight">Devenir donneur</h1>
      <p className="mt-2 rounded-[10px] bg-gris-clair px-3.5 py-2.5 text-sm text-texte-2">
        Connecté en tant que <span className="font-medium break-all text-texte">{email}</span>
      </p>
      <p className="mt-3 text-texte-2">
        Votre numéro sera visible par les familles qui cherchent du sang de votre groupe.
      </p>

      <form onSubmit={inscrire} noValidate className="mt-5">
        <label htmlFor="nom" className="mb-2 block font-medium">
          Nom complet
        </label>
        <input
          id="nom"
          autoComplete="name"
          maxLength={80}
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          aria-invalid={!!erreurs.nom || undefined}
          className={`h-14 w-full rounded-[10px] border bg-white px-4 text-base outline-none focus:border-rouge ${
            erreurs.nom ? "border-rouge" : "border-bordure"
          }`}
        />
        {erreurs.nom && <p className="mt-1.5 text-sm text-rouge">{erreurs.nom}</p>}

        <label htmlFor="telephone" className="mt-5 mb-2 block font-medium">
          Téléphone
        </label>
        <PhoneInput id="telephone" value={telephone} onChange={setTelephone} erreur={!!erreurs.telephone} />
        {erreurs.telephone && <p className="mt-1.5 text-sm text-rouge">{erreurs.telephone}</p>}

        <p className="mt-5 mb-2 font-medium">Votre groupe sanguin</p>
        <BloodGroupGrid value={groupe} onChange={setGroupe} label="Votre groupe sanguin" />
        {erreurs.groupe && <p className="mt-1.5 text-sm text-rouge">{erreurs.groupe}</p>}

        <label htmlFor="ville" className="mt-5 mb-2 block font-medium">
          Ville
        </label>
        <CitySelect id="ville" value={ville} onChange={setVille} erreur={!!erreurs.ville} />
        {erreurs.ville && <p className="mt-1.5 text-sm text-rouge">{erreurs.ville}</p>}

        <label
          className={`mt-5 flex min-h-12 cursor-pointer items-start gap-3 rounded-[10px] border bg-gris-clair/60 p-4 ${
            erreurs.consentement ? "border-rouge" : "border-bordure"
          }`}
        >
          <input
            type="checkbox"
            checked={consentement}
            onChange={(e) => setConsentement(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-rouge"
          />
          <span className="text-[15px]">
            J&apos;accepte que mon numéro soit visible pour les personnes qui cherchent du sang
          </span>
        </label>
        {erreurs.consentement && <p className="mt-1.5 text-sm text-rouge">{erreurs.consentement}</p>}

        {erreurGlobale && (
          <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce">{erreurGlobale}</p>
        )}

        <button
          type="submit"
          disabled={envoi}
          className="mt-6 min-h-14 w-full rounded-[10px] bg-rouge font-medium text-white disabled:opacity-60"
        >
          {envoi ? "Inscription…" : "Je m'inscris comme donneur"}
        </button>
      </form>
    </section>
  );
}

function Confirmation({ inscrit }: { inscrit: Inscrit }) {
  const prenom = inscrit.nom.split(/\s+/)[0];
  const receveurs = receveursPossibles(inscrit.groupe);
  const origine = typeof window !== "undefined" ? window.location.origin : "";
  const lienPartage = `https://wa.me/?text=${encodeURIComponent(
    `Devenez donneur de sang sur Sang Mauritanie, l'inscription prend 1 minute : ${origine}/inscription`,
  )}`;

  return (
    <section className="text-center">
      <div className="mx-auto mt-8 grid size-28 place-items-center rounded-full bg-vert-clair/50">
        <div className="grid size-20 place-items-center rounded-full bg-vert-clair">
          <IconeCheck className="size-9 text-vert" />
        </div>
      </div>
      <h1 className="mt-5 text-[26px] font-medium" role="status">
        Merci, {prenom} !
      </h1>
      <p className="mt-2 text-texte-2">
        Vous êtes maintenant donneur. Une famille pourra vous appeler si elle a besoin de votre groupe.
      </p>

      <dl className="mt-6 divide-y divide-bordure rounded-[10px] border border-bordure px-4 text-start">
        <div className="flex items-center justify-between py-3.5">
          <dt className="text-texte-2">Groupe</dt>
          <dd>
            <BloodBadge groupe={inscrit.groupe} taille="pastille" />
          </dd>
        </div>
        <div className="flex items-center justify-between py-3.5">
          <dt className="text-texte-2">Ville</dt>
          <dd className="font-medium">{inscrit.ville}</dd>
        </div>
        <div className="flex items-center justify-between py-3.5">
          <dt className="text-texte-2">Téléphone</dt>
          <dd className="font-medium" dir="ltr">
            +222 {formatTelephone(inscrit.telephone)}
          </dd>
        </div>
      </dl>

      <p className="mt-4 flex items-start gap-2 rounded-[10px] bg-rouge-clair/60 p-3.5 text-start text-sm text-rouge-fonce">
        <IconeCoeur className="mt-px size-5 shrink-0 text-rouge" />
        <span>
          Le groupe <span className="font-medium">{inscrit.groupe}</span> peut donner à {listeFr(receveurs)}. Votre
          inscription compte beaucoup.
        </span>
      </p>

      <Link
        href="/"
        className="mt-6 flex min-h-14 items-center justify-center rounded-[10px] bg-rouge font-medium text-white"
      >
        Retour à la recherche
      </Link>
      <a
        href={lienPartage}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex min-h-14 items-center justify-center gap-2 rounded-[10px] bg-vert font-medium text-white"
      >
        <IconeWhatsApp className="size-5" />
        Partager l&apos;application
      </a>
    </section>
  );
}
