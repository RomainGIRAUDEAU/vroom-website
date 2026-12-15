// Mentions légales : texte fourni par Abel (RIV-512, 14/12/2026), corrigé par Amine le 15/12/2026
// (directeur de la publication, pas de numéro de téléphone).
import type { LegalBlock } from "./types";

export const MENTIONS: LegalBlock[] = [
  { t: "h2", x: "Éditeur du site" },
  {
    t: "ul",
    items: [
      "VROOM, société par actions simplifiée au capital de 1 500 €",
      "Siège social : 76 allée Louis Blériot, 30320 Marguerittes",
      "RCS Nîmes 994 323 061 (SIRET 994 323 061 00014)",
      "TVA intracommunautaire : FR72 994 323 061",
      "Email : contact@vroompro.app",
      "Directeur de la publication : M. Amine Ichalalen, Directeur général",
    ],
  },
  { t: "h2", x: "Hébergeur" },
  {
    t: "ul",
    items: [
      "Google Cloud EMEA Limited",
      "70 Sir John Rogerson's Quay, Dublin 2, Irlande",
      "https://cloud.google.com",
    ],
  },
  {
    t: "p",
    x: "Le site est hébergé sur Google Cloud Run, dans la région europe-west1 (Belgique). Les données de l'application sont hébergées par Firebase (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande).",
  },
  { t: "h2", x: "Conception et réalisation" },
  { t: "p", x: "Riviera Flow, https://rivieraflow.com" },
  { t: "h2", x: "Propriété intellectuelle" },
  {
    t: "p",
    x: "Le site, ses textes, images, logos, marques et éléments graphiques sont la propriété de VROOM ou de ses partenaires. Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable de VROOM est interdite.",
  },
];
