import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Sample Reviews",
  description: "Where a real practice's reviews would go. Everything on this page is a sample written for the demo.",
  alternates: { canonical: "/reviews" },
};

const SAMPLES = [
  { quote: "I put off going for years because I get nervous. They told me what they were doing the whole time and stopped when I asked.", about: "General dentistry", href: "/services/general-dentistry" },
  { quote: "Cracked a tooth on a Tuesday morning and was in the chair that afternoon.", about: "Emergency visit", href: "/services/emergency-dentistry" },
  { quote: "I knew the total before I agreed to anything, and the bill matched the paper.", about: "Dental implant", href: "/services/dental-implants" },
  { quote: "Nobody at work noticed the aligners until I pointed them out.", about: "Clear aligners", href: "/services/invisalign" },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        title="Sample reviews"
        subtitle="Brightside is a made-up practice, so we wrote these four as examples. A real office would show its own patients here."
        image={IMAGES.office.equipment}
      />
      <section className="bg-white section-y">
        <ul className="container-page">
          {SAMPLES.map((r) => (
            <li key={r.href} className="grid gap-3 border-b border-navy/15 py-10 first:pt-0 md:grid-cols-[1fr_220px] md:gap-12">
              <blockquote className="font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-navy">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <p className="md:pt-2">
                <span className="block font-semibold text-navy">Sample review, not a real patient</span>
                <Link href={r.href} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-teal-dark">{r.about}</Link>
              </p>
            </li>
          ))}
        </ul>
      </section>
      <CTABanner tooth={false} />
    </>
  );
}
