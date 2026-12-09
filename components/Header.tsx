"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { IconClose, IconDownload, IconMenu, IconPhone } from "./Icons";

const NAV = [
  { label: "Accueil", href: "/" },
  { label: "Particuliers", href: "/particuliers" },
  { label: "Professionnels", href: "/professionnels" },
  { label: "Notre mission", href: "/mission" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isPro = pathname === "/professionnels";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Bouton d'action : « Être contacté » côté pros, téléchargement de l'app sinon
  const cta = isPro
    ? { href: "/contact?sujet=pro#formulaire", label: "Être contacté", Icon: IconPhone }
    : { href: "/particuliers#application", label: "Télécharger l'app", Icon: IconDownload };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-vroom-black/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-6">
        <Logo withPro={isPro} />
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? "nav-link-active" : ""}`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={cta.href} className="btn-line-yellow hidden !px-5 !py-2.5 sm:inline-flex">
            <cta.Icon className="h-4 w-4" />
            {cta.label}
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  pathname === item.href ? "bg-white/5 text-vroom-yellow" : "text-zinc-200"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href={cta.href} className="btn-yellow mt-2 w-full">
              <cta.Icon className="h-4 w-4" />
              {cta.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
