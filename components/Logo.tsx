import Link from "next/link";

/**
 * Logo officiel Vroom (fourni par le client, détouré depuis le PNG fond noir).
 * - wordmark : « VROOM » seul, pour l'en-tête
 * - full : avec la signature « Un clic & ça repart ! », pour le pied de page
 */
export default function Logo({
  withPro = false,
  variant = "wordmark",
  className = "",
}: {
  withPro?: boolean;
  variant?: "wordmark" | "full";
  className?: string;
}) {
  const full = variant === "full";
  return (
    <Link href="/" className={`flex items-center gap-2.5 select-none ${className}`} aria-label="Vroom - accueil">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={full ? "/images/logo/vroom-logo.png" : "/images/logo/vroom-wordmark.png"}
        alt="Vroom"
        width={493}
        height={full ? 155 : 108}
        className={full ? "h-14 w-auto" : "h-8 w-auto md:h-9"}
      />
      {withPro && (
        <span className="rounded-md bg-vroom-yellow px-1.5 py-0.5 font-display text-[17px] font-extrabold leading-none text-black">
          PRO
        </span>
      )}
    </Link>
  );
}
