import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/img";
import PageHero from "@/components/PageHero";
import StoreBadges from "@/components/StoreBadges";
import Faq, { FAQ_PARTICULIERS } from "@/components/Faq";
import { StepNumber, YellowCta } from "@/components/Blocks";
import {
  IconBattery,
  IconCheck,
  IconCoins,
  IconDownload,
  IconLock,
  IconPin,
  IconPlayCircle,
  IconShield,
  IconSmartphone,
  IconTire,
  IconTow,
  IconWrench,
  IconEuro,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Particuliers — Vous n'êtes plus jamais seul sur la route",
  description:
    "Une panne, un imprévu ou un besoin d'entretien ? Vroom vous met en relation avec un professionnel fiable, près de vous : batterie, crevaison, entretien, remorquage, vérification du véhicule.",
};

/* ---------------------------------- HERO ---------------------------------- */

function Hero() {
  return (
    <PageHero
      src={IMG.heroParticuliers}
      alt="Automobiliste adossé à sa voiture en panne au coucher du soleil, triangle de signalisation posé sur la route"
      position="60% center"
      photoWidth="lg:w-[58%]"
    >
      <div className="max-w-3xl pb-10">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-zinc-200 md:text-sm">
          Assistance auto · Entretien · Dépannage
        </p>
        <h1 className="h1 mt-4 !text-[2.4rem] sm:!text-5xl lg:!text-[3.4rem]">
          Vous n&apos;êtes plus jamais
          <br />
          <span className="text-vroom-yellow">seul sur la route.</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-200 md:text-lg">
          Une panne, un imprévu ou un besoin d&apos;entretien ? Vroom vous met en relation avec un professionnel
          fiable, près de vous, rapidement.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="#application" className="btn-yellow !rounded-full !px-7">
            Télécharger Vroom
            <IconDownload className="h-4 w-4" />
          </Link>
          <Link href="#comment-ca-marche" className="btn !rounded-full border border-white/70 bg-black/30 text-white backdrop-blur hover:border-vroom-yellow hover:text-vroom-yellow">
            <IconPlayCircle className="h-3.5 w-3.5" />
            Voir comment ça marche
          </Link>
        </div>
        <StoreBadges className="mt-5" />
      </div>
    </PageHero>
  );
}

/* ---------------------------- COMMENT ÇA MARCHE ---------------------------- */

const STEPS = [
  {
    icon: IconSmartphone,
    title: "Décrivez votre besoin",
    text: "Indiquez votre panne ou votre demande en quelques clics, votre position est ajoutée automatiquement.",
  },
  {
    icon: IconEuro,
    title: "Recevez des devis clairs",
    text: "Les professionnels vérifiés autour de vous vous envoient leur prix. Vous comparez et choisissez.",
  },
  {
    icon: IconWrench,
    title: "Un professionnel intervient",
    text: "Un mécanicien de confiance, près de vous, se déplace. Vous payez dans l'application.",
  },
];

function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="scroll-mt-24">
      <div className="container-site">
        <div className="rounded-3xl border border-white/10 bg-vroom-card/90 px-6 py-8 md:px-10">
          <h2 className="text-center text-2xl font-extrabold md:text-3xl">Comment ça marche ?</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-4">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative flex items-start gap-4 md:pr-8">
                <s.icon className="mt-6 h-12 w-12 shrink-0 text-white" />
                <div>
                  <StepNumber n={i + 1} />
                  <h3 className="mt-2 text-base font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{s.text}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <span aria-hidden className="absolute right-0 top-10 hidden text-2xl text-zinc-400 md:block">
                    ›
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- SERVICES --------------------------------- */

const SERVICES = [
  { icon: IconBattery, title: "Batterie", text: "Démarrage, remplacement, contrôle." },
  { icon: IconTire, title: "Crevaison", text: "Roue de secours, réparation ou remplacement." },
  { icon: IconWrench, title: "Entretien", text: "Vidange, plaquettes, disques, révision simple." },
  { icon: IconTow, title: "Remorquage", text: "En cas d'immobilisation, vers le garage de votre choix (hors autoroute)." },
  { icon: IconShield, title: "Vérification du véhicule", text: "Un contrôle complet pour rouler en toute confiance." },
];

const TRUST = [
  { icon: IconShield, title: "Professionnels sélectionnés", text: "Des mécaniciens vérifiés et notés par les clients." },
  { icon: IconCoins, title: "Tarifs transparents", text: "Un prix clair avant l'intervention, sans mauvaise surprise." },
  { icon: IconLock, title: "Paiement sécurisé", text: "Un règlement simple et sécurisé depuis l'application." },
];

function Services() {
  return (
    <section id="services" className="scroll-mt-24 pt-12 md:pt-16">
      <div className="container-site">
        <h2 className="text-2xl font-extrabold md:text-3xl">Nos services</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((s) => (
            <div key={s.title} className="card-hover p-5">
              <s.icon className="h-8 w-8 text-vroom-yellow" />
              <h3 className="mt-4 text-lg font-bold leading-tight">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          {TRUST.map((t) => (
            <div key={t.title} className="flex items-start gap-4 md:px-6 md:first:pl-4">
              <t.icon className="h-9 w-9 shrink-0 text-vroom-yellow" />
              <div>
                <h3 className="text-[15px] font-bold">{t.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ L'APPLICATION ------------------------------ */

const APP_POINTS = [
  "Demande d'intervention en quelques clics",
  "Devis des professionnels proches, à comparer",
  "Suivi de votre intervention dans l'application",
  "Historique de vos interventions",
  "Professionnels fiables et notés",
];

function AppSection() {
  return (
    <section id="application" className="scroll-mt-24 py-14 md:py-20">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute inset-0 rounded-full bg-vroom-yellow/10 blur-3xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={IMG.appParticuliers}
            alt="Écrans de l'application Vroom : accueil « En panne ? » et choix du service (batterie, crevaison, entretien, remorquage, vérification)"
            loading="lazy"
            className="relative w-full rounded-3xl [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"
          />
        </div>
        <div>
          <h2 className="h2">
            L&apos;application <span className="text-vroom-yellow">Vroom</span>
          </h2>
          <p className="mt-2 text-lg text-zinc-300">L&apos;assistance auto, dans votre poche.</p>
          <ul className="mt-6 space-y-3">
            {APP_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] text-zinc-100">
                <IconCheck className="h-5 w-5 shrink-0 text-vroom-yellow" />
                {p}
              </li>
            ))}
          </ul>
          <StoreBadges className="mt-8" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- ZONES ---------------------------------- */

function Zones() {
  return (
    <section id="zones" className="scroll-mt-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-vroom-card px-6 py-6 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <IconPin className="h-10 w-10 shrink-0 text-vroom-yellow" />
            <div>
              <h2 className="text-xl font-extrabold md:text-2xl">Où intervenons-nous ?</h2>
              <p className="mt-1 text-sm text-zinc-400">
                Nous commençons à Nîmes et développons progressivement le service dans votre région.
              </p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-vroom-yellow px-4 py-2 text-sm font-semibold text-black">
              <IconPin className="h-4 w-4" />
              Nîmes
            </li>
            {["Montpellier", "Avignon"].map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm text-zinc-100">
                <IconPin className="h-4 w-4" />
                {c}
              </li>
            ))}
            <li className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm text-zinc-300">
              Bientôt : Marseille, Toulouse, Nice…
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 pt-14 md:pt-20">
      <div className="container-site grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
        <div>
          <h2 className="text-2xl font-extrabold md:text-3xl">Questions fréquentes</h2>
          <p className="mt-3 text-zinc-400">Les réponses aux questions les plus courantes.</p>
        </div>
        <Faq items={FAQ_PARTICULIERS} />
      </div>
    </section>
  );
}

/* ---------------------------------- PAGE ----------------------------------- */

export default function ParticuliersPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Services />
      <AppSection />
      <Zones />
      <FaqSection />
      <YellowCta
        title="Prêt à rouler l'esprit tranquille ?"
        text="Téléchargez Vroom et profitez d'une assistance auto rapide, fiable et en toute confiance."
        cta="Télécharger Vroom"
        href="#application"
      />
    </>
  );
}
