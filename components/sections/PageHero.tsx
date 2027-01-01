/* eslint-disable @next/next/no-img-element -- srcset is hand-set so phones get the small file */
import type { ReactNode } from "react";

interface PageHeroProps {
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  /** Photo shown beside the title, never behind it */
  image?: { src: string; alt: string; thumb?: string; card?: string };
}

export function PageHero({ title, subtitle, children, image }: PageHeroProps) {
  const small = image?.thumb ?? image?.card;
  return (
    <section className={`on-dark bg-teal-field text-white ${image ? "md:grid md:grid-cols-[1.15fr_1fr]" : ""}`}>
      <div className="flex flex-col justify-center px-5 pb-12 pt-10 sm:px-8 md:min-h-[460px] md:py-20 md:pl-[max(2rem,calc((100vw-80rem)/2))] md:pr-12">
        <h1 className="max-w-[14ch] text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-white">
          {title}
        </h1>
        {subtitle && <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{subtitle}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-2 max-sm:[&>*]:px-3.5 sm:gap-3">{children}</div>}
      </div>
      {image && (
        <div className="lean relative h-56 overflow-hidden md:h-auto">
          <img
            src={image.src}
            srcSet={small && `${small} 800w, ${image.src} 1600w`}
            sizes="(min-width: 768px) max(46vw, 690px), 100vw"
            alt={image.alt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      )}
    </section>
  );
}
