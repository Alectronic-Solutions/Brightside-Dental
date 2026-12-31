import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PRACTICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden on-dark bg-teal-field px-6 py-32">
      <div className="relative max-w-md text-center">
        <h1 className="mt-2 text-4xl font-bold text-white sm:text-5xl">
          This page took a sick day
        </h1>
        <p className="mt-4 text-lg text-white">
          We could not find that page. It may have moved, or the link may
          have a typo.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/contact" size="lg" variant="outline-white">
            Contact the Office
          </Button>
        </div>

        <p className="mt-8 text-sm text-white">
          Need us now? Call{" "}
          <a
            href={PRACTICE.phoneHref}
            className="font-medium text-teal-light hover:text-white"
          >
            {PRACTICE.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
