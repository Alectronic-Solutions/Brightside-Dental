"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { IMAGES } from "@/lib/images";

const { office, team } = IMAGES;

/* span: columns out of 6 on wide screens */
const PHOTOS = {
  office: [
    { label: "Patient lounge", src: office.waiting.thumb, alt: office.waiting.alt, span: "md:col-span-4" },
    { label: "Front desk", src: office.reception.thumb, alt: office.reception.alt, span: "md:col-span-2" },
    { label: "Treatment room", src: office.treatmentRoom.thumb, alt: office.treatmentRoom.alt, span: "md:col-span-3" },
    { label: "Consultation room", src: office.consultation.thumb, alt: office.consultation.alt, span: "md:col-span-3" },
    { label: "Digital scans", src: office.imaging.thumb, alt: office.imaging.alt, span: "md:col-span-2" },
    { label: "Exam room", src: office.equipment.thumb, alt: office.equipment.alt, span: "md:col-span-4" },
  ],
  team: [
    { label: "Dr. Angela Chen, dentist and founder", src: team.drChen.src, alt: team.drChen.alt, span: "md:col-span-2" },
    { label: "Maria Reyes, hygienist", src: team.mariaReyes.src, alt: team.mariaReyes.alt, span: "md:col-span-2" },
    { label: "Jordan Tran, front desk", src: team.jordanTran.src, alt: team.jordanTran.alt, span: "md:col-span-2" },
  ],
};

export function GalleryGrid() {
  const [active, setActive] = useState<keyof typeof PHOTOS>("office");

  return (
    <div>
      <div className="flex gap-2" role="group" aria-label="Choose photos">
        {(["office", "team"] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className={cn(
              "min-h-12 rounded-xl border-2 border-navy px-5 font-semibold",
              active === id ? "bg-navy text-white" : "text-navy hover:bg-teal-light",
            )}
          >
            {id === "office" ? "Office" : "Team"}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-x-5 gap-y-8 md:grid-cols-6">
        {PHOTOS[active].map((p) => (
          <figure key={p.label} className={p.span}>
            <div className={cn("drift relative overflow-hidden rounded-3xl bg-teal-light", active === "team" ? "h-[26rem]" : "h-60 sm:h-80 md:h-[23rem]")}>
              <Image src={p.src} alt={p.alt} fill className="object-cover object-top" sizes="(min-width: 768px) 60vw, 100vw" />
            </div>
            <figcaption className="mt-3 font-semibold text-navy">{p.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
