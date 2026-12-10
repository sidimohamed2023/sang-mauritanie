export const GROUPES_SANGUINS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export type GroupeSanguin = (typeof GROUPES_SANGUINS)[number];

export const VILLES = [
  "Nouakchott",
  "Nouadhibou",
  "Rosso",
  "Kiffa",
  "Kaédi",
  "Zouérate",
  "Atar",
  "Néma",
  "Sélibaby",
  "Aleg",
  "Tidjikja",
  "Aïoun",
  "Akjoujt",
] as const;

export const HOPITAUX = [
  "Centre Hospitalier National",
  "Hôpital Cheikh Zayed",
  "Hôpital de l'Amitié",
  "Centre National de Transfusion Sanguine",
  "Hôpital de Nouadhibou",
  "Hôpital de Kiffa",
] as const;

/** Numéro mauritanien : 8 chiffres commençant par 2, 3 ou 4. */
export const REGEX_TELEPHONE = /^[234][0-9]{7}$/;

export const INDICATIF = "222";
