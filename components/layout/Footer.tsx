import Link from "next/link";
import { Logo } from "./Logo";
import { PRACTICE, SERVICES } from "@/lib/constants";

const PAGES = [
  { href: "/new-patients", label: "New patients" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Sample reviews" },
  { href: "/faq", label: "Questions" },
  { href: "/contact", label: "Contact" },
];
const LEGAL = [
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-of-use", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/sitemap-page", label: "Site map" },
];
const link = "inline-flex min-h-9 items-center underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-white">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-[1fr_1fr_1.25fr] lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-[34ch] text-white/80">
            A made-up dental office. This site is a demo by{" "}
            <a href="https://alectronicsolutions.com/" className="text-white underline underline-offset-4">Alectronic Solutions</a>. Prices, people and photos are samples.
          </p>
        </div>
        <nav aria-label="Services">
          <h2 className="text-lg text-white">Services</h2>
          <ul className="mt-3 text-white/80">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More pages">
          <h2 className="text-lg text-white">The practice</h2>
          <ul className="mt-3 text-white/80">
            {PAGES.map((p) => (
              <li key={p.href}><Link href={p.href} className={link}>{p.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-lg text-white">Reach us</h2>
          <ul className="mt-3 text-white/80">
            <li><a href={PRACTICE.smsHref} className={link}>Text {PRACTICE.phone}</a></li>
            <li><a href={PRACTICE.phoneHref} className={link}>Call {PRACTICE.phone}</a></li>
            <li><a href={`mailto:${PRACTICE.email}`} className={link}>{PRACTICE.email}</a></li>
            {/* The chat puts its link here once it has loaded. */}
            <li data-chat-slot={link} />
          </ul>
          <dl className="mt-3 max-w-[260px] text-white/80">
            {Object.entries(PRACTICE.hours).map(([days, time]) => (
              <div key={days} className="flex justify-between gap-4 py-1"><dt>{days}</dt><dd>{time}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <div className="container-page flex flex-wrap gap-x-6 border-t border-white/20 py-5 text-sm text-white/80">
        <p className="mr-4 flex min-h-9 items-center">© {new Date().getFullYear()} {PRACTICE.name}</p>
        {LEGAL.map((l) => <Link key={l.href} href={l.href} className={link}>{l.label}</Link>)}
      </div>
    </footer>
  );
}
