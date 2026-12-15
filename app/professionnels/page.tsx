import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/img";
import { CGS_PDF } from "@/lib/legal/types";
import PageHero from "@/components/PageHero";
import { PhonesPro } from "@/components/PhoneMockups";
import Faq, { FAQ_PRO } from "@/components/Faq";
import { StepNumber, TrustBar } from "@/components/Blocks";
import {
  IconArrowRight,
  IconBell,
  IconBolt,
  IconCalendar,
  IconCheckCircle,
  IconCoins,
  IconHeadset,
  IconPhone,
  IconPin,
  IconShield,
  IconSmartphone,
  IconUsers,
  IconWrench,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Vroom Pro — Votre savoir-faire mérite de nouvelles opportunités",
  description:
    "Mécaniciens, garages, dépanneurs : rejoignez le réseau Vroom Pro. Choisissez quand et où intervenir, sans abonnement — Vroom prend uniquement une commission sur vos interventions.",
};

const JOIN_HREF = "/contact?sujet=pro#formulaire";

/* ---------------------------------- HERO ---------------------------------- */

function Hero() {
  return (
    <PageHero
      src={IMG.heroPro}
      alt="Dépanneur partenaire Vroom Pro, bras croisés, devant sa dépanneuse au crépuscule"
      position="30% center"
      photoWidth="lg:w-[56%]"
    >
      <div className="max-w-3xl pb-12">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-zinc-100 md:text-sm">
          Vroom Pro <span className="text-vroom-yellow">—</span> Professionnels de l&apos;automobile
          <span aria-hidden className="h-[3px] w-7 rounded-full bg-vroom-yellow" />
        </p>
        <h1 className="h1 mt-4 !text-[2.3rem] sm:!text-5xl lg:!text-[3.3rem]">
          Votre savoir-faire mérite
          <br />
          <span className="text-vroom-yellow">de nouvelles opportunités.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-200 md:text-lg">
          Rejoignez le réseau Vroom et développez votre activité en toute liberté, avec des interventions qualifiées
          près de vous.
        </p>
        <Link href={JOIN_HREF} className="btn-yellow mt-7 !px-8 !py-4 !text-base">
          Devenir partenaire Vroom
          <IconArrowRight className="h-5 w-5" />
        </Link>
        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-100">
          {[
            { icon: IconShield, label: "Interventions qualifiées" },
            { icon: IconCoins, label: "Paiement rapide et sécurisé" },
            { icon: IconUsers, label: "Un réseau de confiance" },
          ].map((b) => (
            <li key={b.label} className="flex items-center gap-2">
              <b.icon className="h-6 w-6 text-vroom-yellow" />
              {b.label}
            </li>
          ))}
        </ul>
      </div>
    </PageHero>
  );
}

/* --------------------------------- ATOUTS ---------------------------------- */

function PinGraphic() {
  return (
    <div aria-hidden className="relative hidden h-24 w-32 shrink-0 sm:block">
      {[96, 64, 34].map((s) => (
        <span
          key={s}
          style={{ width: s * 1.4, height: s * 0.5 }}
          className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-[50%] border border-vroom-yellow/50"
        />
      ))}
      <IconPin className="absolute bottom-3 left-1/2 h-14 w-14 -translate-x-1/2 text-vroom-yellow drop-shadow-[0_0_14px_rgba(255,214,10,0.6)]" />
    </div>
  );
}

function BarsGraphic() {
  return (
    <div aria-hidden className="relative hidden h-24 w-36 shrink-0 items-end gap-2 sm:flex">
      {[22, 38, 56, 80].map((h) => (
        <span key={h} style={{ height: `${h}%` }} className="w-5 rounded-sm bg-gradient-to-t from-vroom-yellow/40 to-vroom-yellow" />
      ))}
      <svg viewBox="0 0 140 90" className="absolute inset-0 h-full w-full text-vroom-yellow" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M2 80C40 70 80 50 128 8" />
        <path d="M112 8h17v16" />
      </svg>
    </div>
  );
}

function Advantages() {
  const cards = [
    {
      icon: IconCalendar,
      title: "Choisissez quand et où vous souhaitez intervenir.",
      text: "Définissez vos disponibilités et votre zone d'intervention selon votre organisation.",
      graphic: <PinGraphic />,
    },
    {
      icon: IconCoins,
      title: "Développez votre activité sans abonnement.",
      text: "Aucun frais fixe. Vroom prend uniquement une commission de 15 % sur vos interventions.",
      graphic: <BarsGraphic />,
    },
  ];
  return (
    <section id="pourquoi" className="scroll-mt-24">
      <div className="container-site grid gap-6 lg:grid-cols-2">
        {cards.map((c) => (
          <div key={c.title} className="flex items-center gap-5 rounded-2xl border border-white/15 bg-vroom-card p-6 md:p-7">
            <span className="icon-tile h-14 w-14 self-start">
              <c.icon className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <h2 className="text-xl font-extrabold leading-snug md:text-2xl">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300 md:text-[15px]">{c.text}</p>
            </div>
            {c.graphic}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------- COMMENT ÇA MARCHE ---------------------------- */

const STEPS = [
  { icon: IconBell, title: "Recevez une demande", text: "Une intervention près de vous selon votre zone et vos disponibilités." },
  { icon: IconCheckCircle, title: "Acceptez-la", text: "Consultez les détails (panne, lieu, tarif) et validez en un clic." },
  { icon: IconWrench, title: "Intervenez", text: "Rendez-vous sur place et réalisez l'intervention." },
];

function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="scroll-mt-24 pt-14 md:pt-20">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-3xl font-extrabold md:text-[2.2rem]">Comment ça marche ?</h2>
          <span aria-hidden className="mt-3 block h-[3px] w-10 rounded-full bg-vroom-yellow" />
          <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-4">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative text-center">
                <div className="relative mx-auto h-20 w-20">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-vroom-card2 text-vroom-yellow">
                    <s.icon className="h-9 w-9" />
                  </span>
                  <StepNumber n={i + 1} className="absolute -right-1 -top-1 h-7 w-7" />
                </div>
                {i < STEPS.length - 1 && (
                  <span aria-hidden className="absolute left-[calc(50%+3.5rem)] right-[calc(-50%+3.5rem)] top-10 hidden border-t border-white/20 sm:block" />
                )}
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-zinc-300">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div id="application" className="relative mx-auto w-full max-w-md scroll-mt-24">
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 rounded-full bg-vroom-yellow/20 blur-3xl" />
          <div className="relative py-4">
            <PhonesPro />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- ENGAGEMENTS ------------------------------- */

function Commitments() {
  return (
    <section id="engagements" className="scroll-mt-24 pt-8">
      <div className="container-site">
        <TrustBar
          boxed
          items={[
            { icon: IconSmartphone, label: "Une application simple et efficace" },
            { icon: IconBolt, label: "Des gains supplémentaires" },
            { icon: IconShield, label: "Un accompagnement dédié" },
            { icon: IconHeadset, label: "Un support réactif" },
          ]}
        />
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

function ProFaq() {
  return (
    <section id="faq" className="section-pad scroll-mt-24">
      <div className="container-site grid gap-8 lg:grid-cols-[0.6fr_1.4fr]">
        <div>
          <h2 className="text-2xl font-extrabold md:text-3xl">Questions fréquentes</h2>
          <p className="mt-3 text-zinc-400">Tout savoir avant de rejoindre le réseau Vroom Pro.</p>
          <Link href={JOIN_HREF} className="btn-line-yellow mt-6">
            <IconPhone className="h-4 w-4" />
            Être contacté
          </Link>
          <p className="mt-6 text-sm text-zinc-400">
            Les conditions de la collaboration sont fixées par nos{" "}
            <a href={CGS_PDF} target="_blank" rel="noopener noreferrer" className="text-vroom-yellow underline underline-offset-2 hover:text-yellow-300">
              Conditions générales de services (PDF)
            </a>
            .
          </p>
        </div>
        <Faq items={FAQ_PRO} />
      </div>
    </section>
  );
}

/* ---------------------------------- PAGE ----------------------------------- */

export default function ProfessionnelsPage() {
  return (
    <>
      <Hero />
      <Advantages />
      <HowItWorks />
      <Commitments />
      <ProFaq />
    </>
  );
}
