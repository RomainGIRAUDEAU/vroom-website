import React from "react";
import Link from "next/link";
import { IconArrowRight, IconDownload } from "./Icons";
import { IMG } from "@/lib/img";

type IconT = (p: { className?: string }) => JSX.Element;

/** Bandeau de réassurance : icône jaune + libellé, séparés par des filets. */
export function TrustBar({
  items,
  boxed = false,
  className = "",
}: {
  items: { icon: IconT; label: string }[];
  boxed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10 ${
        boxed ? "rounded-2xl border border-white/10 bg-vroom-card/80 px-6 py-5 backdrop-blur" : ""
      } ${className}`}
    >
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-3 lg:justify-center lg:px-4">
          <it.icon className="h-7 w-7 shrink-0 text-vroom-yellow" />
          <span className="text-[15px] font-medium text-zinc-100">{it.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Pastille numérotée jaune des étapes. */
export function StepNumber({ n, className = "" }: { n: string | number; className?: string }) {
  return (
    <span
      className={`flex h-6 w-6 items-center justify-center rounded-full bg-vroom-yellow text-xs font-extrabold text-black ${className}`}
    >
      {n}
    </span>
  );
}

/** Bandeau final jaune avec photo (maquette Particuliers). */
export function YellowCta({
  title,
  text,
  cta,
  href,
}: {
  title: string;
  text: string;
  cta: string;
  href: string;
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="container-site">
        <div className="relative grid overflow-hidden rounded-3xl bg-vroom-yellow text-black md:grid-cols-[0.9fr_1.6fr]">
          <div className="relative h-44 md:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.ctaRoute} alt="Rétroviseur d'une voiture sur la route au coucher du soleil" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-vroom-yellow via-transparent to-transparent md:bg-gradient-to-l" />
          </div>
          <div className="flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h2 className="text-2xl font-extrabold md:text-3xl">{title}</h2>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-black/75">{text}</p>
            </div>
            <Link
              href={href}
              className="btn shrink-0 bg-black !px-7 !py-4 !text-base text-white hover:bg-zinc-800"
            >
              <IconDownload className="h-5 w-5" />
              {cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Lien texte jaune avec flèche. */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-vroom-yellow hover:underline">
      {children}
      <IconArrowRight className="h-4 w-4" />
    </Link>
  );
}
