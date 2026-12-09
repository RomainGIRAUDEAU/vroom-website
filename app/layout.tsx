import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Titres : géométrique et très gras, comme sur les maquettes
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vroom — La liberté de rouler, en toute confiance",
    template: "%s | Vroom",
  },
  description:
    "Vroom, votre partenaire automobile au quotidien : assistance, entretien et intervention à domicile par des professionnels vérifiés près de chez vous. Et Vroom Pro pour les mécaniciens et dépanneurs qui veulent développer leur activité.",
  keywords: [
    "Vroom",
    "assistance automobile",
    "dépannage auto",
    "remorquage",
    "dépanneuse",
    "mécanicien mobile",
    "application dépannage",
    "Nîmes",
  ],
  openGraph: {
    title: "Vroom — La liberté de rouler, en toute confiance",
    description:
      "Une panne, un doute ou un besoin d'entretien ? Vroom vous met en relation avec un professionnel fiable, près de vous.",
    type: "website",
    locale: "fr_FR",
    siteName: "Vroom",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
