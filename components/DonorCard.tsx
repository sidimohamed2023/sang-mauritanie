import type { Donneur } from "@/lib/supabase";
import { INDICATIF } from "@/lib/constants";
import BloodBadge from "./BloodBadge";
import { IconePin, IconeTelephone, IconeWhatsApp } from "./Icons";

type Props = {
  donneur: Donneur;
  groupeMalade: string;
  /** Ville choisie dans la recherche ; sinon celle du donneur. */
  villeRecherche: string;
};

export default function DonorCard({ donneur, groupeMalade, villeRecherche }: Props) {
  const ville = villeRecherche || donneur.ville;
  const message = `Bonjour, j'ai trouvé votre contact sur Sang Mauritanie. Un malade a besoin de sang du groupe ${groupeMalade} à ${ville}. Pouvez-vous nous aider ?`;
  const lienWhatsApp = `https://wa.me/${INDICATIF}${donneur.telephone}?text=${encodeURIComponent(message)}`;

  return (
    <article className="rounded-[10px] border border-bordure bg-white p-4">
      <div className="flex items-start gap-3">
        <BloodBadge groupe={donneur.groupe_sanguin} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-medium">{donneur.nom}</p>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-texte-2">
            <IconePin className="size-4" />
            {donneur.ville}
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-[20px] bg-vert-clair px-2.5 py-1 text-xs font-medium text-vert">
          <span className="size-1.5 rounded-full bg-vert" aria-hidden="true" />
          Disponible
        </span>
      </div>
      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <a
          href={`tel:+${INDICATIF}${donneur.telephone}`}
          className="flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-rouge font-medium text-white"
        >
          <IconeTelephone className="size-5" />
          Appeler
        </a>
        <a
          href={lienWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-vert font-medium text-white"
        >
          <IconeWhatsApp className="size-5" />
          WhatsApp
        </a>
      </div>
    </article>
  );
}

/** Carte grise affichée pendant le chargement. */
export function DonorCardSquelette() {
  return (
    <div className="animate-pulse rounded-[10px] border border-bordure p-4" aria-hidden="true">
      <div className="flex items-center gap-3">
        <div className="size-12 rounded-[10px] bg-gris-clair" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/2 rounded bg-gris-clair" />
          <div className="h-3 w-1/3 rounded bg-gris-clair" />
        </div>
      </div>
      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <div className="h-12 rounded-[10px] bg-gris-clair" />
        <div className="h-12 rounded-[10px] bg-gris-clair" />
      </div>
    </div>
  );
}
