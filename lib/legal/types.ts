export type LegalBlock =
  | { t: "h2"; x: string }
  | { t: "h3"; x: string }
  | { t: "p"; x: string }
  | { t: "ul"; items: string[] };

/** « Version de [date] » des documents de l'avocat : date de mise en ligne sur le site. */
export const LEGAL_VERSION = "15 décembre 2026";

export const CGS_PDF = "/documents/VROOM-CGS-Professionnels.pdf";
