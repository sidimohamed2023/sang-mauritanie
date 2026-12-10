"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { IconeRetour } from "@/components/Icons";
import { CLE_EMAIL, CLE_NEXT, REGEX_EMAIL, envoyerLienMagique } from "@/lib/lien-magique";
import { cheminInterne } from "@/lib/redirection";

export default function ConnexionPage() {
  return (
    <Suspense>
      <FormulaireConnexion />
    </Suspense>
  );
}

function FormulaireConnexion() {
  const router = useRouter();
  const parametres = useSearchParams();
  const next = cheminInterne(parametres.get("next"));
  const lienExpire = parametres.get("erreur") === "lien-expire";

  const [email, setEmail] = useState("");
  const [erreurEmail, setErreurEmail] = useState<string | null>(null);
  const [erreurEnvoi, setErreurEnvoi] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  async function envoyer(evenement: FormEvent) {
    evenement.preventDefault();
    if (envoi) return;
    const adresse = email.trim().toLowerCase();
    setErreurEnvoi(null);
    if (!REGEX_EMAIL.test(adresse)) {
      setErreurEmail("Cet email n'est pas valide.");
      return;
    }
    setErreurEmail(null);

    setEnvoi(true);
    const erreur = await envoyerLienMagique(adresse, next);
    if (erreur) {
      setErreurEnvoi(erreur);
      setEnvoi(false);
      return;
    }
    sessionStorage.setItem(CLE_EMAIL, adresse);
    sessionStorage.setItem(CLE_NEXT, next ?? "");
    router.push("/connexion/verifiez");
  }

  return (
    <section>
      <Link href="/" aria-label="Retour à l'accueil" className="-ms-3 mt-2 grid size-12 place-items-center rounded-[10px]">
        <IconeRetour className="size-6" />
      </Link>

      <h1 className="mt-2 text-[26px] font-medium leading-tight">Connexion ou inscription</h1>
      <p className="mt-2 text-texte-2">
        Entrez votre email. Nous vous envoyons un lien pour vous connecter, sans mot de passe.
      </p>

      {lienExpire && (
        <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce" role="alert">
          Ce lien a expiré. Demandez-en un nouveau.
        </p>
      )}

      <form onSubmit={envoyer} noValidate className="mt-5">
        <label htmlFor="email" className="mb-2 block font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="nom@exemple.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!erreurEmail || undefined}
          className={`h-[52px] w-full rounded-[10px] border bg-white px-4 text-base outline-none focus:border-rouge ${
            erreurEmail ? "border-rouge" : "border-bordure"
          }`}
        />
        {erreurEmail && <p className="mt-1.5 text-sm text-rouge">{erreurEmail}</p>}

        {erreurEnvoi && (
          <p className="mt-4 rounded-[10px] bg-rouge-clair p-3.5 text-sm text-rouge-fonce" role="alert">
            {erreurEnvoi}
          </p>
        )}

        <button
          type="submit"
          disabled={envoi}
          className="mt-5 min-h-14 w-full rounded-[10px] bg-rouge font-medium text-white disabled:opacity-60"
        >
          {envoi ? "Envoi en cours…" : "Recevoir mon lien de connexion"}
        </button>
        <p className="mt-3 text-center text-sm text-texte-2">Pas encore de compte ? Il sera créé automatiquement.</p>
      </form>
    </section>
  );
}
