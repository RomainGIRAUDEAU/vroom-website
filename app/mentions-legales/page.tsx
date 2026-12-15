import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalBlocks } from "@/components/LegalPage";
import { MENTIONS } from "@/lib/legal/mentions";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Vroom : éditeur, hébergeur, propriété intellectuelle, médiation et droit applicable.",
};

const linkCls = "text-vroom-yellow underline underline-offset-2 hover:text-yellow-300";

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales" current="/mentions-legales">
      <LegalBlocks blocks={MENTIONS} />

      <h2 className="mt-12 font-display text-lg font-extrabold uppercase tracking-tight text-white md:text-xl">
        Données personnelles et cookies
      </h2>
      <p className="mt-4">
        Le traitement des données personnelles et l&apos;usage des cookies sont décrits dans la{" "}
        <Link href="/politique-de-confidentialite" className={linkCls}>Politique de confidentialité</Link>.
      </p>

      <h2 className="mt-12 font-display text-lg font-extrabold uppercase tracking-tight text-white md:text-xl">
        Médiation de la consommation
      </h2>
      <p className="mt-4">
        En cas de litige, le consommateur peut recourir gratuitement à un médiateur de la consommation, dans les
        conditions prévues à l&apos;
        <Link href="/cgu#article-21" className={linkCls}>article 21 des Conditions générales d&apos;utilisation</Link>.
      </p>

      <h2 className="mt-12 font-display text-lg font-extrabold uppercase tracking-tight text-white md:text-xl">
        Droit applicable
      </h2>
      <p className="mt-4">Le présent site et ses mentions légales sont soumis au droit français.</p>
    </LegalPage>
  );
}
