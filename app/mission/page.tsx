import type React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/img";
import PageHero from "@/components/PageHero";
import { IconArrowRight, IconBolt, IconLayers, IconShield, IconUsers } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Notre mission — Vous permettre de rouler en toute confiance",
  description:
    "Vroom connecte les automobilistes à des professionnels fiables, proches et réactifs, pour simplifier chaque imprévu de la route. Application développée par Riviera Flow (Sophia Antipolis).",
};

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`eyebrow ${dark ? "!text-zinc-800" : ""}`}>{children}</p>;
}

/* ---------------------------------- HERO ---------------------------------- */

function Hero() {
  return (
    <PageHero
      src={IMG.heroMission}
      alt="Route sinueuse au coucher du soleil vue depuis le rétroviseur d'une voiture"
      position="center"
      photoWidth="lg:w-[58%]"
    >
      <div className="max-w-xl pb-16 lg:pb-24">
        <Eyebrow>Notre mission</Eyebrow>
        <h1 className="h1 mt-5 !text-[2.4rem] sm:!text-5xl lg:!text-[3.6rem]">
          Vous permettre de rouler <span className="text-vroom-yellow">en toute confiance.</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-200 md:text-lg">
          Vroom connecte les automobilistes à des professionnels fiables, proches et réactifs, pour simplifier chaque
          imprévu de la route.
        </p>
        <Link href="/particuliers#application" className="btn-yellow mt-7 !px-7 !py-3.5">
          Découvrir l&apos;application
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PageHero>
  );
}

/* -------------------------------- HISTOIRE --------------------------------- */

function Story() {
  return (
    <section className="bg-[#f4f4f2] py-14 text-zinc-900 md:py-20">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={IMG.mecanicienDos}
            alt="Mécanicien Vroom de dos, veste au logo Vroom, dans un atelier"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div>
          <Eyebrow dark>Notre histoire</Eyebrow>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-[2.6rem]">Née d&apos;un constat simple.</h2>
          <p className="mt-6 text-base leading-relaxed text-zinc-700 md:text-lg">
            Une panne, un voyant, un doute… et souvent les mêmes questions : qui appeler ? à quel prix ? en qui avoir
            confiance ?
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-700 md:text-lg">
            Vroom est née de l&apos;envie d&apos;apporter une réponse claire, rapide et humaine à ces moments
            stressants, en valorisant le savoir-faire des professionnels de l&apos;automobile.
          </p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- VALEURS --------------------------------- */

const VALUES = [
  { icon: IconShield, title: "Confiance", text: "Des professionnels sélectionnés, transparents et engagés à vos côtés." },
  { icon: IconBolt, title: "Autonomie", text: "La liberté de choisir quand, où et comment intervenir ou être dépanné." },
  {
    icon: IconUsers,
    title: "Appartenance",
    text: "Une communauté d'automobilistes et de professionnels qui partagent les mêmes exigences.",
  },
  { icon: IconLayers, title: "Simplicité", text: "Une solution claire, rapide et accessible, pour gérer l'essentiel sans complication." },
];

function Values() {
  return (
    <section id="valeurs" className="section-pad scroll-mt-24">
      <div className="container-site">
        <Eyebrow>Nos valeurs</Eyebrow>
        <h2 className="h2 mt-5">
          Ce qui guide Vroom,
          <br />
          <span className="text-vroom-yellow">au quotidien.</span>
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="card-hover p-6">
              <v.icon className="h-9 w-9 text-vroom-yellow" />
              <h3 className="mt-4 text-xl font-extrabold">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- AMBITION --------------------------------- */

function Ambition() {
  return (
    <section className="relative overflow-hidden bg-[#f4f4f2] text-zinc-900">
      <div className="relative h-[300px] sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[55%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMG.ambition}
          alt="Conducteur souriant regardant la route par la fenêtre de sa voiture au coucher du soleil"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[60%_center]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#f4f4f2] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#f4f4f2] lg:via-[#f4f4f2]/30 lg:via-25%" />
      </div>
      <div className="container-site relative py-12 lg:flex lg:min-h-[440px] lg:items-center lg:py-20">
        <div className="max-w-lg">
          <Eyebrow dark>Notre ambition</Eyebrow>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-[2.6rem] md:leading-[1.1]">
            Aller plus loin
            <br />
            pour <span className="text-[#e0b400]">votre mobilité.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-zinc-700 md:text-lg">
            Aujourd&apos;hui, Vroom vous accompagne lors des imprévus. Demain, nous irons plus loin, avec des services
            toujours plus utiles pour entretenir, anticiper et profiter pleinement de votre véhicule, en toute
            sérénité.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ RIVIERA FLOW ------------------------------- */

function RivieraFlow() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-site">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-vroom-card p-7 md:flex-row md:items-center md:p-9">
          <div>
            <Eyebrow>Notre studio tech</Eyebrow>
            <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">
              Application développée par <span className="text-vroom-yellow">Riviera Flow</span>
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Agence de développement d&apos;applications mobiles basée à Sophia Antipolis, Riviera Flow conçoit et
              développe l&apos;application Vroom, de l&apos;idée jusqu&apos;à la mise en production.
            </p>
          </div>
          <a href="https://rivieraflow.com" target="_blank" rel="noopener noreferrer" className="btn-line-yellow shrink-0">
            rivieraflow.com
            <IconArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- PAGE ----------------------------------- */

export default function MissionPage() {
  return (
    <>
      <Hero />
      <Story />
      <Values />
      <Ambition />
      <RivieraFlow />
    </>
  );
}
