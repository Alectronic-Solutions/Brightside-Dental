"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { PRACTICE, SERVICES } from "@/lib/constants";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/new-patients", label: "New patients" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "Questions" },
];

export function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    menu.current?.close();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && menu.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [pathname]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="on-dark sticky top-0 z-50 bg-teal-field text-white">
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] w-full max-w-[84rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={current(l.href)}
                className="inline-flex min-h-11 items-center font-semibold decoration-2 underline-offset-[7px] hover:underline aria-[current=page]:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Button href="/contact" size="sm">Book a visit</Button>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="grid h-11 w-11 place-items-center lg:hidden"
          >
            <Menu className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Native dialog: traps focus, closes on Escape and hands focus back */}
      <dialog ref={menu} aria-label="Navigation menu" className="menu on-dark bg-teal-field text-white">
        <div className="flex h-[72px] items-center justify-between px-5 sm:px-8">
          <Logo onClick={close} />
          <button type="button" aria-label="Close menu" onClick={close} className="grid h-11 w-11 place-items-center">
            <X className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 pb-10 sm:px-8">
          <ul className="mt-2">
            {[{ href: "/", label: "Home" }, ...LINKS, { href: "/contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} prefetch={false} onClick={close} className="block py-1.5 font-display text-[2.25rem] font-bold leading-tight tracking-[-0.02em]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 border-t border-white/30 pt-4">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} onClick={close} className="flex min-h-11 items-center text-lg">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={PRACTICE.smsHref} size="lg" variant="ghost" className="mt-6 w-full">
            Text {PRACTICE.phone}
          </Button>
        </div>
      </dialog>
    </header>
  );
}
