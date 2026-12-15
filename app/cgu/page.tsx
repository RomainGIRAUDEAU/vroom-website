import type { Metadata } from "next";
import LegalPage, { LegalBlocks } from "@/components/LegalPage";
import { CGU } from "@/lib/legal/cgu";
import { LEGAL_VERSION } from "@/lib/legal/types";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description: "Conditions générales d'utilisation de la marketplace Vroom (site et application) pour les particuliers.",
};

export default function CguPage() {
  return (
    <LegalPage title="Conditions générales d'utilisation" version={LEGAL_VERSION} current="/cgu">
      <LegalBlocks blocks={CGU} />
    </LegalPage>
  );
}
