"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IMAGES } from "@/lib/images";

const REASONS = [
  { say: "I'm due for a cleaning", get: "General dentistry", href: "/services/general-dentistry", image: IMAGES.services.general },
  { say: "Something hurts", get: "Emergency visits, same day when we can", href: "/services/emergency-dentistry", image: IMAGES.services.emergency },
  { say: "I'm missing a tooth", get: "Implants", href: "/services/dental-implants", image: IMAGES.services.implants },
  { say: "I want them straighter", get: "Clear aligners", href: "/services/invisalign", image: IMAGES.services.invisalign },
  { say: "I don't like how they look", get: "Whitening, bonding and veneers", href: "/services/cosmetic-dentistry", image: IMAGES.services.cosmetic },
];

/** Services listed the way a patient would say them. */
export function Reasons() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-white section-y">
      <div className="container-page">
        <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold">What brings you in?</h2>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <ul className="border-t-2 border-navy">
            {REASONS.map((r, i) => (
              <li key={r.href} className="border-b border-navy/15">
                <Link
                  href={r.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center gap-4 py-4 sm:py-5"
                >
                  <Image src={r.image.card} alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-lg object-cover lg:hidden" />
                  <span>
                    <span className="block font-display text-[clamp(1.5rem,3.1vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-navy group-hover:text-teal-field group-focus-visible:text-teal-field">
                      {r.say}
                    </span>
                    <span className="mt-1 block text-warmgray">{r.get}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden min-h-[420px] overflow-hidden rounded-3xl bg-teal-light lg:block" aria-hidden="true">
            {REASONS.map((r, i) => (
              <Image
                key={r.href}
                src={r.image.card}
                alt=""
                fill
                sizes="440px"
                className={`object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
