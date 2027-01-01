import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTABanner } from "@/components/sections/CTABanner";
import { Grow } from "@/components/sections/Grow";
import { PageHero } from "@/components/sections/PageHero";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Our Sacramento Dental Practice",
  description:
    "Meet the team behind Brightside Dental in Sacramento, CA. A small team, plain explanations, and written estimates.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Nobody rushes you",
    body: "Nitrous and oral sedation are available if you get nervous, and we keep warm blankets on hand. Raise a hand and we stop.",
  },
  {
    title: "The bill matches the paper",
    body: "Before we schedule anything, you get a written plan with your insurance already applied, so you know what you will owe.",
  },
  {
    title: "We live here too",
    body: "Most of our team lives in Sacramento. Plenty of our patients are people we also run into at the grocery store.",
  },
];

const ROOMS = [
  { label: "Where we take a look", image: IMAGES.office.equipment, wide: true },
  { label: "Where we talk it over", image: IMAGES.office.consultation, wide: false },
  { label: "Where the work happens", image: IMAGES.office.treatmentRoom, wide: false },
  { label: "Where you see your own scan", image: IMAGES.office.imaging, wide: true },
];

export default function AboutPage() {
  const { drChen, mariaReyes, jordanTran } = IMAGES.team;
  return (
    <>
      <PageHero
        title="A small Sacramento office"
        subtitle="We keep the team small, explain treatment in plain language, and give you a written estimate before anything is scheduled."
        image={IMAGES.office.reception}
      />

      <section id="team" className="scroll-mt-24 bg-white section-y">
        <div className="container-page">
          <h2 className="title-lg max-w-[16ch]">The people you will see at every visit</h2>

          <div className="mt-12 grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-14">
            <Photo image={drChen} className="h-[320px] sm:h-[460px]" sizes="(min-width: 768px) 620px, 100vw" />
            <Bio name="Dr. Angela Chen" role="Dentist and founder" big>
              Dr. Chen started Brightside to do gentle, conservative care. She handles exams, fillings, crowns, implants
              and cosmetic work, and she calls you herself the evening after a big procedure.
            </Bio>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-20 md:pl-[12%]">
            <div>
              <Photo image={mariaReyes} className="h-[380px] sm:h-[440px]" sizes="(min-width: 640px) 460px, 100vw" />
              <Bio name="Maria Reyes" role="Hygienist">
                Nervous patients ask for Maria by name. She explains what she is doing as she goes and stops whenever you
                need a break.
              </Bio>
            </div>
            <div className="sm:pt-20">
              <Photo image={jordanTran} className="h-[380px] sm:h-[440px]" sizes="(min-width: 640px) 460px, 100vw" />
              <Bio name="Jordan Tran" role="Front desk, insurance and billing">
                Ask Jordan what your plan covers. You will go over the whole cost together before you commit to
                anything.
              </Bio>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-teal-light section-y">
        <div className="container-page">
          <h2 className="title-lg">What we won&apos;t cut corners on</h2>
          <div className="rows mt-10">
            {VALUES.map((v) => (
              <div key={v.title} className="grid gap-2 py-7 md:grid-cols-2 md:gap-14 md:py-9">
                <h3 className="text-[clamp(1.6rem,3vw,2.4rem)]">{v.title}</h3>
                <p className="max-w-[52ch] text-lg">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Grow image={IMAGES.office.waiting} focus={14}>Sit anywhere. Nobody will hand you a clipboard.</Grow>

      <section className="bg-white section-y">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className="title-lg max-w-[14ch]">Have a look around first</h2>
            <Link href="/gallery" className="text-link">
              See the full gallery
            </Link>
          </div>
          <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-5">
            {ROOMS.map((r) => (
              <figure key={r.label} className={r.wide ? "sm:col-span-3" : "sm:col-span-2"}>
                <div className="drift relative h-60 overflow-hidden rounded-3xl bg-teal-light sm:h-80">
                  <Image src={r.image.thumb} alt={r.image.alt} fill className="object-cover" sizes="(min-width: 640px) 60vw, 100vw" />
                </div>
                <figcaption className="mt-3 font-semibold text-navy">{r.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Meet the team in person"
        subtext="Book a first visit, or call if you would like to ask us something before you commit."
      />
    </>
  );
}

function Photo({ image, className, sizes }: { image: { src: string; alt: string }; className: string; sizes: string }) {
  return (
    <div className={`drift relative overflow-hidden rounded-3xl bg-teal-light ${className}`}>
      <Image src={image.src} alt={image.alt} fill className="object-cover object-top" sizes={sizes} />
    </div>
  );
}

function Bio({ name, role, big, children }: { name: string; role: string; big?: boolean; children: React.ReactNode }) {
  return (
    <div className={big ? "" : "mt-5"}>
      <h3 className={big ? "text-[clamp(2rem,4vw,3rem)]" : "text-3xl"}>{name}</h3>
      <p className="mt-1 font-semibold text-teal-field">{role}</p>
      <p className={`mt-3 max-w-[46ch] ${big ? "text-lg" : ""}`}>{children}</p>
    </div>
  );
}
