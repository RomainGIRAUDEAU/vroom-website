import React from "react";
import Link from "next/link";
import type { LegalBlock } from "@/lib/legal/types";

const LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgu", label: "CGU" },
  { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
];

// URL ou adresse e-mail dans le texte des documents : rendues cliquables.
const AUTO_LINK = /(https?:\/\/[^\s,;)]+[^\s,;).]|[\w.+-]+@[\w-]+\.[\w.]+\w)/g;

export function Rich({ text }: { text: string }) {
  const parts = text.split(AUTO_LINK);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const isMail = part.includes("@") && !part.startsWith("http");
        return (
          <a
            key={i}
            href={isMail ? `mailto:${part}` : part}
            {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="break-words text-vroom-yellow underline underline-offset-2 hover:text-yellow-300"
          >
            {part}
          </a>
        );
      })}
    </>
  );
}

export function LegalBlocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2
                key={i}
                id={/^ARTICLE (\d+)/.exec(b.x)?.[1] ? `article-${/^ARTICLE (\d+)/.exec(b.x)![1]}` : undefined}
                className="mt-12 scroll-mt-28 font-display text-lg font-extrabold uppercase tracking-tight text-white first:mt-0 md:text-xl">
                {b.x}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-8 font-display text-base font-bold text-vroom-yellow md:text-lg">
                {b.x}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="mt-4 list-disc space-y-2 pl-6 marker:text-vroom-yellow">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Rich text={it} />
                  </li>
                ))}
              </ul>
            );
          default:
            return (
              <p key={i} className="mt-4">
                <Rich text={b.x} />
              </p>
            );
        }
      })}
    </>
  );
}

/** Mise en page commune aux pages juridiques : titre, version, texte en colonne lisible. */
export default function LegalPage({
  title,
  version,
  current,
  children,
}: {
  title: string;
  version?: string;
  current: string;
  children: React.ReactNode;
}) {
  return (
    <section className="pb-24 pt-32 md:pt-40">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Informations légales</p>
          <h1 className="h2 mt-5">{title}</h1>
          {version && <p className="mt-3 text-sm text-zinc-500">Version du {version}</p>}
          <nav aria-label="Documents légaux" className="mt-6 flex flex-wrap gap-2">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={l.href === current ? "page" : undefined}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  l.href === current
                    ? "border-vroom-yellow bg-vroom-yellow/10 text-vroom-yellow"
                    : "border-white/15 text-zinc-300 hover:border-vroom-yellow/60 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-10 border-t border-white/10 pt-10 text-[15px] leading-relaxed text-zinc-300">{children}</div>
        </div>
      </div>
    </section>
  );
}
