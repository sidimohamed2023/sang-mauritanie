import { VILLES } from "@/lib/constants";
import { IconeChevron, IconePin } from "./Icons";

type Props = {
  value: string;
  onChange: (ville: string) => void;
  /** Ajoute l'option « Toutes les villes » (valeur vide). */
  avecToutes?: boolean;
  id?: string;
  erreur?: boolean;
  label?: string;
};

export default function CitySelect({ value, onChange, avecToutes = false, id, erreur, label = "Ville" }: Props) {
  return (
    <div className="relative">
      <IconePin className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-rouge" />
      <select
        id={id}
        aria-label={label}
        aria-invalid={erreur || undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-14 w-full appearance-none rounded-[10px] border bg-white ps-12 pe-11 text-base outline-none focus:border-rouge ${
          erreur ? "border-rouge" : "border-bordure"
        } ${value ? "text-texte" : "text-texte-2"}`}
      >
        {avecToutes ? (
          <option value="">Toutes les villes</option>
        ) : (
          <option value="" disabled>
            Choisir une ville
          </option>
        )}
        {VILLES.map((ville) => (
          <option key={ville} value={ville}>
            {ville}
          </option>
        ))}
      </select>
      <IconeChevron className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-texte-2" />
    </div>
  );
}
