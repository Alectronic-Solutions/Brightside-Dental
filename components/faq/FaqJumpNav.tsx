"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface FaqJumpNavProps {
  groups: { id: string; label: string }[];
}

/**
 * Sticky category bar for the FAQ page. Highlights the group currently in
 * view and, on phones, keeps the active pill scrolled into the visible strip.
 */
export function FaqJumpNav({ groups }: FaqJumpNavProps) {
  const [active, setActive] = useState(groups[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = groups
      .map((g) => document.getElementById(g.id))
      .filter((el): el is HTMLElement => el !== null);

    // The current group is the last one whose top has passed 40% of the screen.
    let raf = 0;
    const update = () => {
      raf = 0;
      const passed = sections.filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.4);
      setActive((passed.at(-1) ?? sections[0])?.id);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
    };
  }, [groups]);

  useEffect(() => {
    const list = listRef.current;
    const pill = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !pill) return;
    // Scroll the strip only, never the page.
    const target = pill.offsetLeft - (list.clientWidth - pill.offsetWidth) / 2;
    list.scrollTo({ left: target, behavior: "instant" });
  }, [active]);

  return (
    <div className="sticky top-[72px] z-30 border-b-hair border-subtle bg-white/95 backdrop-blur-sm">
      <nav aria-label="FAQ categories" className="container-page relative">
        <div
          ref={listRef}
          className="no-scrollbar relative -mx-5 overflow-x-auto px-5 py-3 sm:mx-0 sm:px-0"
        >
          {/* w-max lets the row scroll cleanly when it does not fit */}
          <div className="flex w-max gap-2">
            {groups.map((g) => {
              const isActive = g.id === active;
              return (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  data-id={g.id}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActive(g.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 min-h-11 rounded-xl border-2 px-3.5 text-[0.95rem] font-semibold transition-colors",
                    isActive
                      ? "border-navy bg-navy text-white"
                      : "border-transparent text-navy hover:bg-teal-light",
                  )}
                >
                  {g.label}
                </a>
              );
            })}
          </div>
        </div>
        {/* Edge fades hint that the strip scrolls on narrow screens */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent lg:hidden"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent lg:hidden"
        />
      </nav>
    </div>
  );
}
