import { IconApple, IconPlay } from "./Icons";

export const APP_STORE_URL = "https://apps.apple.com/fr/app/id6763515382";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=org.vroom.vroomapp";

export default function StoreBadges({ className = "" }: { className?: string }) {
  const badge =
    "flex items-center gap-2.5 rounded-lg border border-white/40 bg-black px-3.5 py-2 transition-colors hover:border-vroom-yellow/70";
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={badge} aria-label="Télécharger Vroom sur l'App Store">
        <IconApple className="h-6 w-6 text-white" />
        <span className="text-left leading-tight">
          <span className="block text-[9px] text-zinc-300">Télécharger sur</span>
          <span className="block text-sm font-semibold text-white">l&apos;App Store</span>
        </span>
      </a>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={badge} aria-label="Télécharger Vroom sur Google Play">
        <IconPlay className="h-5 w-5 text-white" />
        <span className="text-left leading-tight">
          <span className="block text-[9px] text-zinc-300">Disponible sur</span>
          <span className="block text-sm font-semibold text-white">Google Play</span>
        </span>
      </a>
    </div>
  );
}
