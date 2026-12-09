"use client";

import { useState } from "react";
import { IconChevronDown } from "./Icons";

export type FaqItem = { q: string; a: string };

export const FAQ_PARTICULIERS: FaqItem[] = [
  {
    q: "Quels types de pannes peuvent être pris en charge ?",
    a: "Batterie à plat, crevaison, remorquage jusqu'au garage de votre choix (hors autoroute), entretien courant (vidange, plaquettes, disques, révision simple) et vérification du véhicule. Les prestations disponibles dépendent des professionnels présents dans votre secteur.",
  },
  {
    q: "Comment est calculé le tarif ?",
    a: "Chaque professionnel fixe son prix dans le devis qu'il vous envoie. Vous voyez le montant avant d'accepter et vous comparez les devis reçus : vous ne payez que l'intervention que vous avez validée.",
  },
  {
    q: "En combien de temps un professionnel intervient-il ?",
    a: "Votre demande part immédiatement aux professionnels disponibles autour de vous. Le délai dépend de leur distance et de leurs disponibilités ; une fois le devis accepté, vous suivez l'intervention dans l'application.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Par carte bancaire, directement dans l'application, de façon sécurisée. Vous n'avez rien à régler en liquide au professionnel.",
  },
  {
    q: "Puis-je choisir mon garage ?",
    a: "Oui. Vous choisissez le professionnel parmi les devis reçus, et pour un remorquage vous indiquez le garage vers lequel votre véhicule doit être conduit.",
  },
];

export const FAQ_CONTACT: FaqItem[] = [
  {
    q: "Comment fonctionne Vroom ?",
    a: "Vous décrivez votre besoin dans l'application. Les professionnels vérifiés autour de vous vous envoient leur devis, vous choisissez celui qui vous convient et vous payez dans l'app. Tout le parcours est détaillé sur la page Particuliers.",
  },
  {
    q: "Quels services sont disponibles ?",
    a: "Batterie, crevaison, entretien, remorquage (hors autoroute) et vérification du véhicule, selon les professionnels disponibles dans votre secteur.",
  },
  {
    q: "Comment devenir partenaire Vroom ?",
    a: "Laissez-nous vos coordonnées via le formulaire en choisissant « Professionnel » : nous vous recontactons pour vérifier votre activité (SIRET, spécialités) et activer votre compte Vroom Pro.",
  },
  {
    q: "Dans quelles villes intervenez-vous ?",
    a: "Nous commençons à Nîmes, Montpellier et Avignon, et développons progressivement le service dans la région. Marseille, Toulouse et Nice arrivent bientôt.",
  },
];

export const FAQ_PRO: FaqItem[] = [
  {
    q: "Combien coûte Vroom Pro ?",
    a: "Aucun abonnement, aucun frais fixe. Vroom prend uniquement une commission de 15 % sur les interventions réalisées via l'application.",
  },
  {
    q: "Dois-je accepter toutes les demandes ?",
    a: "Non. Vous recevez les demandes de votre zone, selon vos disponibilités, et vous ne répondez qu'à celles qui vous intéressent. Vous pouvez aussi vous mettre en pause à tout moment.",
  },
  {
    q: "Comment suis-je payé ?",
    a: "Le client paie dans l'application. Le montant, déduction faite de la commission, est versé sur votre compte bancaire via Stripe, notre partenaire de paiement sécurisé.",
  },
  {
    q: "Qui peut devenir partenaire ?",
    a: "Les mécaniciens (en atelier ou mobiles), les garages et les dépanneurs-remorqueurs disposant d'un SIRET. Votre profil est vérifié par l'équipe Vroom avant activation.",
  },
  {
    q: "Dans quelles zones ?",
    a: "Les demandes arrivent aujourd'hui à Nîmes, Montpellier et Avignon. D'autres villes ouvrent progressivement.",
  },
];

export default function Faq({
  items = FAQ_PARTICULIERS,
  variant = "cards",
}: {
  items?: FaqItem[];
  /** cards : lignes encadrées (Particuliers) ; lines : liste à filets (Contact) */
  variant?: "cards" | "lines";
}) {
  const [openIdx, setOpenIdx] = useState<number>(-1);
  return (
    <div className={variant === "cards" ? "space-y-3" : "divide-y divide-white/10"}>
      {items.map((f, i) => {
        const open = openIdx === i;
        return (
          <div
            key={f.q}
            className={
              variant === "cards"
                ? `overflow-hidden rounded-xl border bg-vroom-card transition-colors ${open ? "border-vroom-yellow/40" : "border-white/10"}`
                : ""
            }
          >
            <button
              className={`flex w-full items-center justify-between gap-4 text-left ${variant === "cards" ? "px-5 py-3.5" : "px-1 py-4"}`}
              onClick={() => setOpenIdx(open ? -1 : i)}
              aria-expanded={open}
            >
              <span className="text-sm font-medium text-white md:text-[15px]">{f.q}</span>
              <IconChevronDown
                className={`h-5 w-5 shrink-0 text-zinc-300 transition-transform duration-300 ${open ? "rotate-180 text-vroom-yellow" : ""}`}
              />
            </button>
            <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className={`text-sm leading-relaxed text-zinc-400 ${variant === "cards" ? "px-5 pb-4" : "px-1 pb-4"}`}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
