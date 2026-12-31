import type { Metadata } from "next";
import { AppointmentForm } from "@/components/contact/AppointmentForm";
import { OpenNow } from "@/components/ui/OpenNow";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { PRACTICE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment in Sacramento, CA",
  description:
    "Book your appointment at Brightside Dental in Sacramento, CA. Request a visit online, find our hours and location, or call (916) 555-0142.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book a visit"
        subtitle="Send a request and we will call to confirm a time. In pain right now? Call us directly."
        image={IMAGES.office.waiting}
      >
        <Button href={PRACTICE.smsHref} size="lg">
          Text {PRACTICE.phone}
        </Button>
        <Button href={PRACTICE.phoneHref} size="lg" variant="ghost">
          Call the office
        </Button>
      </PageHero>

      <section className="bg-white section-y">
        <div className="container-page grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <AppointmentForm />
          </div>

          <div className="min-w-0">
            <OpenNow className="font-display text-3xl font-bold leading-tight text-navy" />
            <dl className="rows mt-5">
              {Object.entries(PRACTICE.hours).map(([days, time]) => (
                <div key={days} className="flex justify-between gap-4 py-3">
                  <dt>{days}</dt>
                  <dd className="font-semibold text-navy">{time}</dd>
                </div>
              ))}
              <div className="flex flex-wrap justify-between gap-x-4 py-3">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${PRACTICE.email}`} className="font-semibold text-navy underline underline-offset-4 hover:text-teal-field">
                    {PRACTICE.email}
                  </a>
                </dd>
              </div>
            </dl>

            <h2 className="mt-12 text-3xl">Finding us</h2>
            <p className="mt-3 max-w-[44ch]">
              We see patients from Sacramento, Elk Grove, Roseville, Folsom, West Sacramento, Rancho Cordova and Citrus
              Heights.
            </p>
            <div className="relative mt-5 h-72 overflow-hidden rounded-3xl bg-teal-light">
              <iframe
                title={`Map of ${PRACTICE.address}`}
                src={PRACTICE.mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
            </div>
            <a href={PRACTICE.mapsUrl} className="text-link mt-3">
              Open Sacramento in Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
