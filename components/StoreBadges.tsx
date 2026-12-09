import { IconApple, IconPlay } from "./Icons";

// Liens stores : à renseigner via NEXT_PUBLIC_APP_STORE_URL / NEXT_PUBLIC_PLAY_STORE_URL
const APP_STORE = process.env.NEXT_PUBLIC_APP_STORE_URL || "/contact";
const PLAY_STORE = process.env.NEXT_PUBLIC_PLAY_STORE_URL || "/contact";

export default function StoreBadges({ className = "" }: { className?: string }) {
  const badge =
    "flex items-center gap-2.5 rounded-lg border border-white/40 bg-black px-3.5 py-2 transition-colors hover:border-vroom-yellow/70";
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={APP_STORE} className={badge}>
        <IconApple className="h-6 w-6 text-white" />
        <span className="text-left leading-tight">
          <span className="block text-[9px] text-zinc-300">Télécharger sur</span>
          <span className="block text-sm font-semibold text-white">l&apos;App Store</span>
        </span>
      </a>
      <a href={PLAY_STORE} className={badge}>
        <IconPlay className="h-5 w-5 text-white" />
        <span className="text-left leading-tight">
          <span className="block text-[9px] text-zinc-300">Disponible sur</span>
          <span className="block text-sm font-semibold text-white">Google Play</span>
        </span>
      </a>
    </div>
  );
}
