import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IMG } from "@/lib/img";
import PageHero from "@/components/PageHero";
import Faq, { FAQ_CONTACT } from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import { TrustBar } from "@/components/Blocks";
import {
  IconArrowRight,
  IconBolt,
  IconHandshake,
  IconMail,
  IconPhone,
  IconPin,
  IconShield,
  IconStar,
  IconUser,
  IconWrench,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact — Échangeons ensemble",
  description:
    "Une question, un besoin, un partenariat ? Écrivez à l'équipe Vroom via le formulaire ou à contact@vroompro.app.",
};

/* ---------------------------------- HERO ---------------------------------- */

function Hero() {
  return (
    <PageHero
      src={IMG.heroContact}
      alt="Phare d'une voiture noire au crépuscule"
      position="70% center"
      photoWidth="lg:w-[52%]"
    >
      <div className="max-w-3xl pb-10">
        <p className="text-sm font-medium uppercase tracking-[0.08em] text-zinc-200 md:text-base">Contact</p>
        <h1 className="h1 mt-3 !text-[2.6rem] sm:!text-5xl lg:!text-[3.4rem]">
          Échangeons <span className="text-vroom-yellow">ensemble.</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-200 md:text-xl">
          Une question, un besoin, un partenariat ?
          <br />
          Notre équipe vous répond rapidement.
        </p>
      </div>
    </PageHero>
  );
}

/* ------------------------------ PROFIL (CHOIX) ----------------------------- */

function Profiles() {
  const cards = [
    {
      icon: IconUser,
      title: "Vous êtes un particulier ?",
      text: "Une question sur un service, une intervention ou l'utilisation de l'application ?",
      href: "/contact?sujet=particulier#formulaire",
      highlight: false,
    },
    {
      icon: IconWrench,
      title: "Vous êtes un professionnel ?",
      text: "Vous souhaitez rejoindre Vroom, devenir partenaire ou en savoir plus sur le fonctionnement ?",
      href: "/contact?sujet=pro#formulaire",
      highlight: true,
    },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {cards.map((c) => (
        <Link
          key={c.title}
          href={c.href}
          className={`group flex items-center gap-5 rounded-2xl border bg-vroom-card/90 p-5 transition-colors hover:border-vroom-yellow md:p-6 ${
            c.highlight ? "border-vroom-yellow/80" : "border-white/15"
          }`}
        >
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-vroom-yellow/15 text-vroom-yellow">
            <c.icon className="h-8 w-8" />
          </span>
          <span className="flex-1">
            <span className="block font-display text-lg font-bold md:text-xl">{c.title}</span>
            <span className="mt-1.5 block text-sm leading-relaxed text-zinc-300">{c.text}</span>
          </span>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 transition-colors group-hover:border-vroom-yellow group-hover:text-vroom-yellow">
            <IconArrowRight className="h-5 w-5" />
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ------------------------- FORMULAIRE + INFOS + FAQ ------------------------- */

const CONTACTS = [
  { icon: IconPhone, title: "Téléphone", value: "04 11 93 00 00", href: "tel:+33411930000", note: "Lun. – Sam. 9h – 19h" },
  { icon: IconMail, title: "E-mail", value: "contact@vroompro.app", href: "mailto:contact@vroompro.app", note: "Réponse sous 24 h" },
  { icon: IconPin, title: "Siège", value: "Nîmes, France" },
];

function Main() {
  return (
    <section className="pb-12 pt-8">
      <div className="container-site">
        <Profiles />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div id="formulaire" className="scroll-mt-24 rounded-2xl border border-white/10 bg-vroom-card p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-bold md:text-[1.9rem]">Envoyez-nous un message</h2>
            <Suspense>
              <ContactForm />
            </Suspense>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-white/10 bg-vroom-card p-6 md:p-7">
              <h2 className="text-xl font-bold md:text-2xl">Autres moyens de nous contacter</h2>
              <ul className="mt-5 divide-y divide-white/10">
                {CONTACTS.map((c) => (
                  <li key={c.title} className="flex items-center gap-4 py-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-vroom-yellow/15 text-vroom-yellow">
                      <c.icon className="h-6 w-6" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold">{c.title}</span>
                      {c.href ? (
                        <a href={c.href} className="text-zinc-200 hover:text-vroom-yellow">
                          {c.value}
                        </a>
                      ) : (
                        <span className="text-zinc-200">{c.value}</span>
                      )}
                    </span>
                    {c.note && <span className="max-w-[9rem] text-right text-sm text-zinc-400">{c.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
            <div id="faq" className="scroll-mt-24 rounded-2xl border border-white/10 bg-vroom-card p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold md:text-2xl">Questions fréquentes</h2>
                <Link href="/particuliers#faq" className="btn-line-yellow !px-4 !py-2 !text-xs">
                  Voir toute la FAQ
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-3">
                <Faq items={FAQ_CONTACT} variant="lines" />
              </div>
            </div>
          </div>
        </div>
        <TrustBar
          className="mt-14"
          items={[
            { icon: IconShield, label: "Une équipe réactive" },
            { icon: IconBolt, label: "Une réponse rapide" },
            { icon: IconHandshake, label: "Un accompagnement dédié" },
            { icon: IconStar, label: "Une relation de confiance" },
          ]}
        />
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <Hero />
      <Main />
    </>
  );
}
