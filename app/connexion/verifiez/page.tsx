"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { IconeEnveloppe } from "@/components/Icons";
import { CLE_EMAIL, CLE_NEXT, envoyerLienMagique } from "@/lib/lien-magique";
import { cheminInterne } from "@/lib/redirection";

const ATTENTE = 60;

export default function VerifiezPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [next, setNext] = useState<string | null>(null);
  const [restant, setRestant] = useState(ATTENTE);
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState<{ texte: string; ok: boolean } | null>(null);

  useEffect(() => {
    setEmail(sessionStorage.getItem(CLE_EMAIL));
    setNext(cheminInterne(sessionStorage.getItem(CLE_NEXT)));
  }, []);

  useEffect(() => {
    if (restant <= 0) return;
    const minuterie = setTimeout(() => setRestant((s) => s - 1), 1000);
    return () => clearTimeout(minuterie);
  }, [restant]);

  async function renvoyer() {
    if (!email || envoi || restant > 0) return;
    setEnvoi(true);
    setMessage(null);
    const erreur = await envoyerLienMagique(email, next);
    setEnvoi(false);
    if (erreur) {
      setMessage({ texte: erreur, ok: false });
    } else {
      setMessage({ texte: "Un nouveau lien vous a été envoyé.", ok: true });
      setRestant(ATTENTE);
    }
  }

  const bloque = !email || envoi || restant > 0;

  return (
    <section className="text-center">
      <div className="mx-auto mt-8 grid size-28 place-items-center rounded-full bg-rouge-clair">
        <IconeEnveloppe className="size-12 text-rouge" />
      </div>

      <h1 className="mt-5 text-[26px] font-medium">Vérifiez votre boîte mail</h1>
      <p className="mt-2 text-texte-2">
        Nous avons envoyé un lien à{" "}
        {email ? <span className="font-medium break-all text-texte">{email}</span> : "votre adresse"}. Ouvrez-le sur ce
        téléphone pour vous connecter.
      </p>
      <p className="mt-4 rounded-[10px] bg-gris-clair p-3.5 text-sm text-texte-2">
        Vous ne le trouvez pas ? Regardez dans les spams ou les courriers indésirables.
      </p>

      {message && (
        <p
          role="status"
          className={`mt-4 rounded-[10px] p-3.5 text-sm ${message.ok ? "bg-vert-clair text-vert" : "bg-rouge-clair text-rouge-fonce"}`}
        >
          {message.texte}
        </p>
      )}

      <button
        type="button"
        onClick={renvoyer}
        disabled={bloque}
        className="mt-6 min-h-14 w-full rounded-[10px] border border-rouge font-medium text-rouge disabled:border-bordure disabled:text-texte-2"
      >
        {envoi ? "Envoi en cours…" : restant > 0 ? `Renvoyer dans ${restant} s` : "Renvoyer le lien"}
      </button>

      <Link
        href={next ? `/connexion?next=${encodeURIComponent(next)}` : "/connexion"}
        className="mt-3 inline-flex min-h-12 items-center text-rouge underline underline-offset-4"
      >
        Changer d&apos;email
      </Link>
    </section>
  );
}
