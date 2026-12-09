import type React from "react";
import Link from "next/link";
import { IMG } from "@/lib/img";
import { TrustBar } from "@/components/Blocks";
import { IconArrowRight, IconBolt, IconCar, IconEuro, IconShield, IconStar, IconWrench } from "@/components/Icons";

/* ------------------------------ CARTE D'ENTRÉE ----------------------------- */

function EntryCard({
  icon: Icon,
  label,
  title,
  highlight,
  text,
  cta,
  href,
  bg,
}: {
  icon: (p: { className?: string }) => JSX.Element;
  label: string;
  title: string;
  highlight: string;
  text: React.ReactNode;
  cta: string;
  href: string;
  bg?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/25 bg-black/70 p-7 backdrop-blur-sm transition-colors hover:border-vroom-yellow/60 md:p-9 lg:pl-[clamp(2rem,9%,5.5rem)]">
      {bg && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bg}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-y-0 right-0 hidden h-full w-[38%] object-cover opacity-80 md:block"
          />
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[38%] bg-gradient-to-r from-black via-black/40 to-transparent md:block" />
        </>
      )}
      <div className="relative">
        <div className="flex items-center gap-4">
          <span className="icon-tile h-14 w-14">
            <Icon className="h-7 w-7" />
          </span>
          <span className="font-display text-base font-bold uppercase tracking-wide md:text-lg">{label}</span>
        </div>
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-[2.3rem]">
          {title} <span className="text-vroom-yellow">{highlight}</span>
        </h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-200 md:text-base">{text}</p>
        <Link href={href} className="btn-yellow mt-7 !rounded-full !px-8 !py-4 !text-base">
          {cta}
          <IconArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}

/* ---------------------------------- PAGE ----------------------------------- */

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      {/* photo plein cadre : route au coucher du soleil */}
      <div className="absolute inset-x-0 top-0 h-[420px] sm:h-[520px] lg:inset-y-0 lg:left-auto lg:h-[78%] lg:w-[64%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMG.heroAccueil}
          alt="Route de campagne au coucher du soleil, une voiture noire au premier plan"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-vroom-black via-vroom-black/20 to-vroom-black/30" />
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-vroom-black via-vroom-black/30 via-30% to-transparent lg:block" />
      </div>

      <div className="container-site relative pb-14 pt-[300px] sm:pt-[380px] lg:pt-[150px]">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-zinc-200 sm:text-sm md:text-base">
          Assistance auto · Entretien · Intervention à domicile
        </p>
        <h1 className="h1 mt-4">
          La liberté de rouler,
          <br />
          <span className="text-vroom-yellow">en toute confiance.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-200 md:text-xl">
          Vroom, votre partenaire automobile au quotidien, pour vous accompagner à chaque étape de votre route.
        </p>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-2">
          <EntryCard
            icon={IconCar}
            label="Vroom Particuliers"
            title="La liberté de"
            highlight="rouler."
            text={
              <>
                Une panne, un doute ou un besoin d&apos;entretien ? Vroom vous accompagne rapidement, simplement et
                en toute confiance.
              </>
            }
            cta="Découvrir Vroom"
            href="/particuliers"
          />
          <EntryCard
            icon={IconWrench}
            label="Vroom Pro"
            title="La liberté de"
            highlight="travailler."
            text={
              <>
                Votre expertise. Vos disponibilités.
                <br />
                De nouvelles opportunités pour développer votre activité avec Vroom.
              </>
            }
            cta="Rejoindre Vroom Pro"
            href="/professionnels"
            bg={IMG.outilsPro}
          />
        </div>

        <TrustBar
          className="mt-12"
          items={[
            { icon: IconBolt, label: "Interventions rapides" },
            { icon: IconShield, label: "Professionnels vérifiés" },
            { icon: IconEuro, label: "Tarifs transparents" },
            { icon: IconStar, label: "Service noté par les clients" },
          ]}
        />
      </div>
    </section>
  );
}
