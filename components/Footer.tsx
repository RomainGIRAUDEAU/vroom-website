import Link from "next/link";
import Logo from "./Logo";
import { CGS_PDF } from "@/lib/legal/types";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Particuliers",
    links: [
      { label: "Comment ça marche", href: "/particuliers#comment-ca-marche" },
      { label: "Nos services", href: "/particuliers#services" },
      { label: "Zones d'intervention", href: "/particuliers#zones" },
      { label: "Questions fréquentes", href: "/particuliers#faq" },
    ],
  },
  {
    title: "Professionnels",
    links: [
      { label: "Pourquoi nous rejoindre", href: "/professionnels#pourquoi" },
      { label: "Comment ça marche", href: "/professionnels#comment-ca-marche" },
      { label: "FAQ Pro", href: "/professionnels#faq" },
      { label: "Devenir partenaire", href: "/contact?sujet=pro#formulaire" },
    ],
  },
  {
    title: "Vroom",
    links: [
      { label: "Notre mission", href: "/mission" },
      { label: "Nos valeurs", href: "/mission#valeurs" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070707]">
      <div className="container-site grid gap-12 py-14 md:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo variant="full" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
            La liberté de rouler, <span className="text-vroom-yellow">en toute confiance.</span>
          </p>
          <a href="mailto:contact@vroompro.app" className="mt-4 inline-block text-sm text-zinc-300 hover:text-vroom-yellow">
            contact@vroompro.app
          </a>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[13px] text-zinc-400 transition-colors hover:text-vroom-yellow">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-xs text-zinc-500 md:flex-row">
          <p>© {new Date().getFullYear()} Vroom SAS - Tous droits réservés.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/mentions-legales" className="transition-colors hover:text-zinc-300">Mentions légales</Link>
            <Link href="/cgu" className="transition-colors hover:text-zinc-300">CGU</Link>
            <a href={CGS_PDF} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-zinc-300">CGS Pro (PDF)</a>
            <Link href="/politique-de-confidentialite" className="transition-colors hover:text-zinc-300">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
