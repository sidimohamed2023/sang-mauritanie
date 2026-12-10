type Props = {
  groupe: string;
  taille?: "carte" | "pastille";
};

/** Badge rouge du groupe sanguin : carré sur les cartes, pastille dans les récapitulatifs. */
export default function BloodBadge({ groupe, taille = "carte" }: Props) {
  if (taille === "pastille") {
    return (
      <span className="inline-flex rounded-[20px] bg-rouge px-3 py-0.5 text-sm font-medium text-white">
        {groupe}
      </span>
    );
  }
  return (
    <span
      aria-label={`Groupe ${groupe}`}
      className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-rouge text-lg font-medium text-white"
    >
      {groupe}
    </span>
  );
}
