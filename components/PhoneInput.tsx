import { formatTelephone, nettoyerTelephone } from "@/lib/format";

type Props = {
  id: string;
  value: string;
  onChange: (chiffres: string) => void;
  erreur?: boolean;
  descriptionId?: string;
};

/** Champ téléphone mauritanien : préfixe +222 fixe, 8 chiffres, clavier numérique. */
export default function PhoneInput({ id, value, onChange, erreur, descriptionId }: Props) {
  return (
    <div
      className={`flex h-14 overflow-hidden rounded-[10px] border bg-white focus-within:border-rouge ${
        erreur ? "border-rouge" : "border-bordure"
      }`}
    >
      <span className="grid place-items-center border-e border-bordure bg-gris-clair px-4 text-texte-2" aria-hidden="true">
        +222
      </span>
      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="22 45 67 89"
        aria-invalid={erreur || undefined}
        aria-describedby={descriptionId}
        value={formatTelephone(value)}
        onChange={(e) => onChange(nettoyerTelephone(e.target.value))}
        className="min-w-0 flex-1 px-4 text-base tracking-wide outline-none"
      />
    </div>
  );
}
