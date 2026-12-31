import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  HeartHandshake,
  ReceiptText,
  MapPin,
} from "lucide-react";
import { CTABanner } from "@/components/sections/CTABanner";
import { Block } from "@/components/ui/Block";
import { PageHero } from "@/components/sections/PageHero";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Our Sacramento Dental Practice",
  description:
    "Meet the team behind Brightside Dental in Sacramento, CA. A small team, plain explanations, and written estimates.",
  alternates: { canonical: "/about" },
};

const TEAM = [
  {
    image: IMAGES.team.drChen,
    name: "Dr. Angela Chen",
    title: "Lead Dentist and Founder",
    credentials:
      "Exams, fillings, crowns, implants and cosmetic work",
    bio: "Dr. Chen started Brightside to do gentle, conservative care. She personally calls patients the evening after major procedures to check in.",
  },
  {
    image: IMAGES.team.mariaReyes,
    name: "Maria Reyes",
    title: "Lead Dental Hygienist",
    credentials: "Cleanings, gum care and nervous first visits",
    bio: "Nervous patients often ask for Maria by name. She explains what she is doing as she goes and stops whenever you need a break.",
  },
  {
    image: IMAGES.team.jordanTran,
    name: "Jordan Tran",
    title: "Patient Care Coordinator",
    credentials: "Insurance, estimates and payment plans",
    bio: "Jordan handles insurance and billing. Ask about your benefits and Jordan will go over the costs with you before you commit to anything.",
  },
];

const VALUES = [
  {
    Icon: HeartHandshake,
    title: "Comfort First",
    body: "Nitrous and oral sedation are available if you get nervous, and we keep warm blankets on hand. Nobody will rush you through a visit.",
  },
  {
    Icon: ReceiptText,
    title: "No-Surprise Billing",
    body: "Before we schedule anything, you get a written treatment plan with your insurance already applied, so you know what you will owe.",
  },
  {
    Icon: MapPin,
    title: "Community Roots",
    body: "Most of our team lives in Sacramento too. Plenty of our patients are people we also run into at the grocery store.",
  },
];

const GALLERY = [
  { label: "Reception", image: IMAGES.office.reception, h: "h-52" },
  { label: "Treatment Room", image: IMAGES.office.treatmentRoom, h: "h-[17rem]" },
  { label: "Consultation Suite", image: IMAGES.office.consultation, h: "h-60" },
  { label: "Modern Equipment", image: IMAGES.office.equipment, h: "h-48" },
  { label: "Patient Lounge", image: IMAGES.office.waiting, h: "h-64" },
  { label: "Digital Imaging", image: IMAGES.office.imaging, h: "h-52" },
  { label: "Smile Results", image: IMAGES.office.smile1, h: "h-56" },
  { label: "Happy Patients", image: IMAGES.office.smile2, h: "h-60" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A small Sacramento office"
        subtitle="We keep the team small, explain treatment in plain language, and give you a written estimate before anything is scheduled."
        image={IMAGES.office.reception}
      />

      {/* Meet the team */}
      <section id="team" className="scroll-mt-24 bg-offwhite section-y">
        <div className="container-page">
          <Block className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl text-charcoal sm:text-4xl">
              The people you will see at every visit
            </h2>
            <p className="mt-4 text-lg text-warmgray">
              We keep the team small, so you see the same faces each time you
              come in.
            </p>
          </Block>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEAM.map((member, i) => (
              <Block
                key={member.name}
               
                className="group overflow-hidden rounded-2xl border-hair border-subtle bg-white shadow-card transition-shadow hover:shadow-card-hover"
              >
                {/* Headshot */}
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* bottom fade */}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-charcoal">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-teal-dark">
                    {member.title}
                  </p>
                  <p className="mt-3 text-[0.8rem] leading-relaxed text-warmgray">
                    {member.credentials}
                  </p>
                  <p className="mt-4 leading-relaxed text-charcoal/78 text-[0.95rem]">
                    {member.bio}
                  </p>
                </div>
              </Block>
            ))}
          </div>
        </div>
      </section>

      {/* Practice values */}
      <section className="bg-white section-y">
        <div className="container-page">
          <Block className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl text-charcoal sm:text-4xl">
              What we won&apos;t cut corners on
            </h2>
          </Block>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <Block
                key={value.title}
               
                className="rounded-2xl border-hair border-subtle bg-offwhite p-7 text-center transition-shadow hover:shadow-card"
              >
                <value.Icon className="mx-auto h-7 w-7 text-teal" strokeWidth={1.5} />
                <h3 className="mt-5 text-xl font-semibold text-charcoal">
                  {value.title}
                </h3>
                <p className="mt-3 leading-relaxed text-warmgray">
                  {value.body}
                </p>
              </Block>
            ))}
          </div>
        </div>
      </section>

      {/* Office gallery with real images */}
      <section className="bg-offwhite section-y">
        <div className="container-page">
          <Block className="flex flex-col items-center gap-4 text-center">
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl text-charcoal sm:text-4xl">
                Inside our Sacramento office
              </h2>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-teal-dark transition-colors hover:text-teal"
            >
              See the full gallery
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </Block>

          <Block
           
            className="mt-12 columns-2 gap-4 md:columns-4 [&>*]:mb-4"
          >
            {GALLERY.map((item) => (
              <div
                key={item.label}
                className={`relative ${item.h} break-inside-avoid overflow-hidden rounded-xl border-hair border-subtle`}
              >
                <Image
                  src={item.image.thumb}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* label overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 to-transparent p-3 pt-8">
                  <span className="block text-xs font-medium text-white/90">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </Block>
        </div>
      </section>

      <CTABanner
        heading="Meet the team in person"
        subtext="Book a first visit, or call if you would like to ask us something before you commit."
      />
    </>
  );
}

