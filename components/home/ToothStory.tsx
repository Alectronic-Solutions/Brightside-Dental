"use client";

/* eslint-disable @next/next/no-img-element -- srcset is hand-set so phones get the small file */
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { BASE_PATH } from "@/lib/base-path";
import { PRACTICE } from "@/lib/constants";
import { STAGES } from "@/lib/stages";
import s from "./ToothStory.module.css";

const file = (name: string, width: number) => `${BASE_PATH}/images/tooth/${name}-${width}.webp`;
const src = (name: string) => ({
  src: file(name, 800),
  srcSet: `${file(name, 480)} 480w, ${file(name, 800)} 800w`,
  sizes: "(min-width: 1000px) 480px, 240px",
});

/**
 * One tooth, pinned while the page scrolls past it. It starts whole between the
 * two halves of the headline, opens, then decays stage by stage beside plain
 * text blocks. The text is ordinary content, so it reads fine with no script.
 */
export function ToothStory() {
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false);
  const [ready, setReady] = useState(false);

  // The inside layers wait until the first screen has finished loading.
  useEffect(() => {
    const go = () => setReady(true);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const raw = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (vh * 0.8)));
      const p = reduced.matches ? Math.round(raw) : raw;
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--o", Math.min(1, Math.max(0, (p - 0.3) / 0.7)).toFixed(4));
      setOpen(p > 0.3);
      setSettled(p > 0.92);
      // Phones pin the text below the tooth, so the next block takes over as it enters.
      const line = window.innerWidth < 1000 ? 0.9 : 0.5;
      let current = 0;
      steps.forEach((step, i) => {
        if (step.getBoundingClientRect().top < vh * line) current = i;
      });
      setStage(current);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // The exam light follows the pointer, and the tooth leans a little toward it.
    const point = (e: PointerEvent) => {
      if (reduced.matches || e.pointerType !== "mouse") return;
      const box = el.querySelector(`.${s.tooth}`)?.getBoundingClientRect();
      if (!box) return;
      el.style.setProperty("--lx", `${(((e.clientX - box.left) / box.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--ly", `${(((e.clientY - box.top) / box.height) * 100).toFixed(1)}%`);
      el.style.setProperty("--lean", (((e.clientX / window.innerWidth) * 2 - 1) * 2.4).toFixed(2));
      el.dataset.lit = "";
    };
    el.addEventListener("pointermove", point, { passive: true });
    update();
    el.dataset.live = "";
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", point);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section ref={root} className={`${s.story} on-dark`} data-stage={stage} data-open={(open && ready) || undefined} data-settled={settled || undefined}>
      <div className={s.track} aria-hidden="true">
        <div className={s.stage}>
          <div className={s.dim} />
          <div className={s.tooth}>
            {ready &&
              STAGES.map((item, i) => (
                <img key={item.id} {...src(`stage-${i}`)} alt="" className={s.inside} data-on={i <= stage || undefined} />
              ))}
            {ready && <img {...src("shell")} alt="" className={s.shell} />}
            <img {...src("whole")} alt="" className={s.whole} fetchPriority="high" />
            <div className={s.light} style={{ "--tooth": `url(${file("whole", 800)})` } as React.CSSProperties} />
            <div className={s.labels} data-on={(open && stage === 0) || undefined}>
              <span className={s.enamel}>Enamel</span>
              <span className={s.dentin}>Dentin</span>
              <span className={s.nerve}>Nerve</span>
            </div>
          </div>
        </div>
      </div>

      <div className={s.hero}>
        <h1 className={s.title}>
          <span>See what </span>
          <span>we see</span>
        </h1>
        <div className={s.intro}>
          <p>Your tooth on the screen, the problem in plain words, and the price before any work starts.</p>
          <div className={s.actions}>
            <Button href="/contact" size="lg">
              Book a visit
            </Button>
            <Button href={PRACTICE.smsHref} size="lg" variant="ghost">
              Text {PRACTICE.phone}
            </Button>
          </div>
        </div>
        <a href="#healthy" className={s.peek}>
          Scroll to open it up
        </a>
      </div>

      <div className={s.steps}>
        <h2 className="sr-only">What a tooth problem costs at each stage</h2>
        {STAGES.map((item, i) => (
          <article key={item.id} id={item.id} data-step data-on={stage === i || undefined} className={s.step}>
            <div>
              <h3>{item.title}</h3>
              <p className={s.body}>{item.body}</p>
              <p className={s.price}>{item.price}</p>
              <p className={s.what}>
                {item.what} <span>Sample price.</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
