import { IMG } from "@/lib/img";
import { IconBattery, IconCar, IconMenu, IconPin, IconStar, IconTire, IconTow, IconWrench, IconCheckCircle, IconCalendar } from "@/components/Icons";

/**
 * Écrans de l'application dessinés en HTML/CSS (texte net à toutes les tailles),
 * à la place des captures découpées dans les maquettes puis agrandies.
 */

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden>
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[2.5px] rounded-sm bg-white" style={{ height: h }} />
          ))}
        </span>
        <span className="ml-1 h-[9px] w-[18px] rounded-[3px] border border-white/80 p-[1px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-white" />
        </span>
      </span>
    </div>
  );
}

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[230px] shrink-0 rounded-[34px] border border-zinc-500/60 bg-zinc-800 p-[5px] shadow-card ${className}`}>
      <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[29px] bg-[#0b0b0b]">
        <div aria-hidden className="absolute left-1/2 top-2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
        <StatusBar />
        {children}
      </div>
    </div>
  );
}

function Wordmark({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/logo/vroom-wordmark.png" alt="" width={493} height={108} className={className} />;
}

/* ------------------------------- PARTICULIERS ------------------------------ */

const SERVICES = [
  { icon: IconBattery, label: "Batterie" },
  { icon: IconTire, label: "Crevaison" },
  { icon: IconWrench, label: "Entretien" },
  { icon: IconTow, label: "Remorquage" },
  { icon: IconCheckCircle, label: "Vérification du véhicule" },
];

export function PhonesParticuliers() {
  return (
    <div
      role="img"
      aria-label="Écrans de l'application Vroom : accueil « En panne ? » et choix du service (batterie, crevaison, entretien, remorquage, vérification)"
      className="relative flex items-start justify-center max-sm:[zoom:0.74]"
    >
      <Phone className="relative z-10 -rotate-3">
        <div className="flex flex-1 flex-col">
          <Wordmark className="mx-auto mt-10 h-6 w-auto" />
          <div className="relative mt-6 h-[42%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.ctaRoute} alt="" loading="lazy" className="h-full w-full object-cover object-[40%_center]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
          </div>
          <div className="mt-auto px-5 pb-7 text-center">
            <p className="text-lg font-extrabold leading-tight text-white">En panne ?</p>
            <p className="mt-1 text-[13px] text-zinc-300">La solution est proche.</p>
            <span className="mt-5 block rounded-full bg-vroom-yellow py-2.5 text-[13px] font-bold text-black">Commencer</span>
          </div>
        </div>
      </Phone>
      <Phone className="-ml-5 mt-10 rotate-3">
        <div className="flex flex-1 flex-col px-4 pt-8">
          <p className="text-[15px] font-bold text-white">Quel est votre besoin ?</p>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.label} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-2.5">
                <s.icon className="h-5 w-5 shrink-0 text-vroom-yellow" />
                <span className="flex-1 text-[12px] font-medium leading-tight text-white">{s.label}</span>
                <Chevron className="h-3.5 w-3.5 text-zinc-400" />
              </li>
            ))}
          </ul>
        </div>
      </Phone>
    </div>
  );
}

/* ------------------------------------ PRO ----------------------------------- */

export function PhonesPro() {
  return (
    <div
      role="img"
      aria-label="Application Vroom Pro : écran « Prêt à intervenir » avec zone d'intervention, et écran « Nouvelle demande » avec bouton Accepter l'intervention"
      className="relative flex items-start justify-center max-sm:[zoom:0.74]"
    >
      <Phone className="relative z-10 -rotate-2">
        <div className="flex flex-1 flex-col px-4 pt-7">
          <div className="flex items-center gap-2">
            <IconMenu className="h-4 w-4 text-white" />
            <div className="mx-auto flex items-center gap-1.5 pr-4">
              <Wordmark className="h-4 w-auto" />
              <span className="rounded bg-vroom-yellow px-1 py-px font-display text-[9px] font-extrabold leading-none text-black">PRO</span>
            </div>
          </div>
          <p className="mt-6 flex items-center gap-2 text-[17px] font-extrabold leading-tight text-white">
            <span className="h-3 w-3 shrink-0 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.7)]" />
            <span>
              Prêt <span className="text-vroom-yellow">à intervenir</span>
            </span>
          </p>
          <p className="mt-2 text-[11px] leading-snug text-zinc-300">Vous pouvez recevoir des demandes près de votre zone.</p>
          <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-white/[0.06] px-3 py-2.5">
            <IconCalendar className="h-5 w-5 shrink-0 text-vroom-yellow" />
            <div className="flex-1 leading-tight">
              <p className="text-[11px] font-semibold text-white">Zone d&apos;intervention</p>
              <p className="text-[10px] text-zinc-400">Nîmes et alentours</p>
            </div>
            <Chevron className="h-3.5 w-3.5 text-zinc-400" />
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
            {[
              ["12", "Interventions"],
              ["1 240 €", "Gains"],
              ["4,9", "Note"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-white/[0.06] px-1 py-2.5">
                <p className="flex items-center justify-center gap-0.5 text-[13px] font-bold text-white">
                  {v}
                  {l === "Note" && <IconStar className="h-3 w-3 text-vroom-yellow" />}
                </p>
                <p className="mt-0.5 text-[9px] text-zinc-400">{l}</p>
              </div>
            ))}
          </div>
          <span className="mb-6 mt-auto block rounded-xl border border-vroom-yellow py-2.5 text-center text-[12px] font-bold text-vroom-yellow">
            Mettre en pause
          </span>
        </div>
      </Phone>
      <Phone className="-ml-5 mt-12 rotate-3">
        <div className="flex flex-1 flex-col px-4 pt-7">
          <div className="flex items-center gap-3">
            <Chevron className="h-4 w-4 rotate-180 text-white" />
            <p className="text-[14px] font-bold text-white">Nouvelle demande</p>
          </div>
          <div className="mt-5 rounded-2xl bg-white/[0.06] p-4">
            <IconCar className="h-8 w-8 text-vroom-yellow" />
            <p className="mt-3 text-[14px] font-bold text-white">Panne de batterie</p>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-zinc-300">
              <IconPin className="h-3.5 w-3.5" />
              Nîmes (7 km)
            </p>
            <p className="mt-4 text-xl font-extrabold text-white">49,00 €</p>
          </div>
          <span className="mt-4 block rounded-xl bg-vroom-yellow py-3 text-center text-[12px] font-bold leading-tight text-black">
            Accepter l&apos;intervention
          </span>
        </div>
      </Phone>
    </div>
  );
}
