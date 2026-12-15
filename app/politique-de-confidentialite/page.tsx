import type { Metadata } from "next";
import LegalPage, { LegalBlocks } from "@/components/LegalPage";
import { POLITIQUE } from "@/lib/legal/politique";
import { LEGAL_VERSION } from "@/lib/legal/types";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Vroom collecte, utilise et protège vos données personnelles, et comment exercer vos droits (RGPD).",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" version={LEGAL_VERSION} current="/politique-de-confidentialite">
      <LegalBlocks blocks={POLITIQUE} />
    </LegalPage>
  );
}
