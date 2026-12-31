import type { Metadata } from "next";
import Link from "next/link";
import { PlainPage } from "@/components/sections/PlainPage";
import { PRACTICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Brightside Dental is a fictional practice. What you can and can't rely on when you use this demo site.",
  alternates: { canonical: "/terms-of-use" },
};

const SECTIONS = [
  {
    title: "This office isn't real",
    content: (
      <p>
        {PRACTICE.name} is a made-up practice on a demo website built by{" "}
        <a href="https://alectronicsolutions.com/" className="text-navy underline underline-offset-4">Alectronic Solutions</a>.
        You can&apos;t become a patient here, and nothing on the site is an offer of care.
      </p>
    ),
  },
  {
    title: "It isn't medical advice",
    content: (
      <p>
        The pages, the estimate tool and the AI chat give general examples. For your own teeth, talk to your own
        dentist. In an emergency, call 911 or go to the nearest emergency room.
      </p>
    ),
  },
  {
    title: "Prices and terms are samples",
    content: <p>Every price, insurance figure and payment plan here was made up to show how a real office could present them.</p>,
  },
  {
    title: "The form books nothing",
    content: (
      <p>
        You can try the appointment form, but it isn&apos;t sent to anyone. The{" "}
        <Link href="/privacy-policy" className="text-navy underline underline-offset-4">privacy page</Link> explains what happens to what you type.
      </p>
    ),
  },
  {
    title: "Photos",
    content: (
      <p>
        The people shown are not dentists or patients of {PRACTICE.name}. Before and after photos are credited beside
        each one, with their licenses.
      </p>
    ),
  },
  {
    title: "On a real site",
    content: <p>A real dental office would have its own terms here, checked by a lawyer.</p>,
  },
];

export default function TermsOfUsePage() {
  return <PlainPage title="Terms of Use" subtitle="Short version: this is a demo, so please don't rely on it for dental care." sections={SECTIONS} />;
}
