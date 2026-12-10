import { GROUPES_SANGUINS } from "@/lib/constants";

type Props = {
  value: string | null;
  onChange: (groupe: string) => void;
  label: string;
};

/** Grille 4 × 2 des groupes sanguins, réutilisée sur l'accueil et dans les formulaires. */
export default function BloodGroupGrid({ value, onChange, label }: Props) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-4 gap-2.5">
      {GROUPES_SANGUINS.map((groupe) => {
        const choisi = groupe === value;
        return (
          <button
            key={groupe}
            type="button"
            aria-pressed={choisi}
            onClick={() => onChange(groupe)}
            className={`min-h-14 rounded-[10px] text-lg font-medium transition-colors ${
              choisi
                ? "bg-rouge text-white shadow-[0_4px_12px_rgba(198,40,40,0.3)]"
                : "bg-rouge-clair text-rouge-fonce"
            }`}
          >
            {groupe}
          </button>
        );
      })}
    </div>
  );
}
