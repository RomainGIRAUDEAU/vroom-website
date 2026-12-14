import React from "react";

/**
 * Hero plein cadre des maquettes : la photo occupe la droite (tout le haut sur
 * mobile) et se fond dans le noir côté texte et en bas. Le header transparent
 * passe par-dessus.
 */
export default function PageHero({
  src,
  alt,
  position = "center",
  photoWidth = "lg:w-[64%]",
  className = "",
  children,
}: {
  src: string;
  alt: string;
  position?: string;
  photoWidth?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-[360px] sm:h-[440px] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:max-w-[860px] ${photoWidth}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          style={{ objectPosition: position }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-vroom-black via-vroom-black/20 via-40% to-vroom-black/40 lg:via-transparent lg:to-transparent" />
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-vroom-black via-vroom-black/40 via-30% to-transparent lg:block" />
      </div>
      <div className="container-site relative pt-[270px] sm:pt-[340px] lg:pt-[150px]">{children}</div>
    </section>
  );
}
