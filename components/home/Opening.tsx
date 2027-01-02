/* eslint-disable @next/next/no-img-element -- the still is art directed: phones get their own crop */
import { Button } from "@/components/ui/Button";
import { StillButton } from "@/components/ui/StillButton";
import { BASE_PATH } from "@/lib/base-path";
import { PRACTICE } from "@/lib/constants";
import { HeroVideo } from "./HeroVideo";

const still = (name: string) => `${BASE_PATH}/video/${name}`;

/** The first screen: a real visit on film, and the promise over it. The tooth story starts right below. */
export function Opening() {
  return (
    <section className="opening on-dark" aria-labelledby="opening-heading">
      <div className="opening-film">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet={still("hero-phone.avif")} />
          <source type="image/avif" srcSet={`${still("hero-1280.avif")} 1280w, ${still("hero-1920.avif")} 1920w`} sizes="100vw" />
          <img src={still("hero-1280.jpg")} alt="" width={1920} height={1080} fetchPriority="high" decoding="async" />
        </picture>
        <HeroVideo src={still("hero")} />
      </div>
      <div className="container-page opening-words">
        <h1 id="opening-heading">Know the price before we start.</h1>
        <p>We show you the tooth on a screen, say what&apos;s wrong in plain words, and write the price down. Then you decide.</p>
        <div className="opening-actions">
          <Button href="/contact" size="lg">
            Book a visit
          </Button>
          <Button href={PRACTICE.smsHref} size="lg" variant="ghost">
            Text {PRACTICE.phone}
          </Button>
        </div>
      </div>
      <StillButton className="opening-still" />
    </section>
  );
}
