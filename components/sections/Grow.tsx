/* eslint-disable @next/next/no-img-element -- srcset is hand-set so phones get the small file */
import type { ReactNode } from "react";

/** A photo that starts small and opens up to fill the screen as you scroll (`.grow` in globals.css). */
export function Grow({ image, focus, children }: {
  image: { src: string; thumb: string; alt: string };
  /** Which part of the picture a narrow phone keeps, in per cent from the left */
  focus: number;
  children: ReactNode;
}) {
  return (
    <section className="grow-scene bg-white">
      <div className="grow-stage on-dark">
        <div className="grow-photo">
          <img src={image.src} srcSet={`${image.thumb} 800w, ${image.src} 1600w`} sizes="(max-width: 767px) 270vw, 100vw" alt={image.alt} loading="lazy" style={{ objectPosition: `${focus}% 50%` }} />
        </div>
        <div className="grow-words">
          <div className="container-page">
            <p>{children}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
