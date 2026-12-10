import { GROUPES_SANGUINS } from "./constants";

/** Pour chaque groupe de malade : les groupes de donneurs compatibles. */
export const COMPATIBILITE: Record<string, string[]> = {
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"],
  "AB-": ["AB-", "A-", "B-", "O-"],
  "O+": ["O+", "O-"],
  "O-": ["O-"],
};

/** Groupes de donneurs qu'un malade peut recevoir (son propre groupe en premier). */
export function donneursCompatibles(groupeMalade: string): string[] {
  return COMPATIBILITE[groupeMalade] ?? [];
}

/** Groupes de malades qu'un donneur peut aider. */
export function receveursPossibles(groupeDonneur: string): string[] {
  return GROUPES_SANGUINS.filter((g) => COMPATIBILITE[g].includes(groupeDonneur));
}
