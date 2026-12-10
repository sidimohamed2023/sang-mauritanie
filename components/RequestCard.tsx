import type { Demande } from "@/lib/supabase";
import { INDICATIF } from "@/lib/constants";
import { tempsEcoule } from "@/lib/format";
import BloodBadge from "./BloodBadge";
import { IconeGoutte, IconeHorloge, IconePin, IconeTelephone } from "./Icons";

type Props = {
  demande: Demande;
  maintenant: number;
};

const UNE_HEURE = 60 * 60 * 1000;

export default function RequestCard({ demande, maintenant }: Props) {
  const nouveau = maintenant - new Date(demande.created_at).getTime() < UNE_HEURE;
  const poches = demande.nombre_poches;

  return (
    <article className="rounded-[10px] border border-bordure bg-white p-4">
      <div className="flex items-start gap-3">
        <BloodBadge groupe={demande.groupe_sanguin} />
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-medium leading-snug">{demande.hopital}</p>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-texte-2">
            <IconePin className="size-4" />
            {demande.ville}
          </p>
        </div>
        {nouveau && (
          <span className="shrink-0 rounded-[20px] bg-rouge px-2.5 py-1 text-xs font-medium text-white">Nouveau</span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-sm text-texte-2">
        <span className="flex items-center gap-1.5 rounded-[20px] bg-gris-clair px-3 py-1">
          <IconeGoutte className="size-4" />
          {poches} {poches > 1 ? "poches demandées" : "poche demandée"}
        </span>
        <span className="flex items-center gap-1.5 rounded-[20px] bg-gris-clair px-3 py-1">
          <IconeHorloge className="size-4" />
          {tempsEcoule(demande.created_at, maintenant)}
        </span>
      </div>
      <a
        href={`tel:+${INDICATIF}${demande.telephone_contact}`}
        className="mt-3.5 flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-rouge font-medium text-white"
      >
        <IconeTelephone className="size-5" />
        Appeler le contact
      </a>
    </article>
  );
}
