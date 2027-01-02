import Link from "next/link";

/** Tooth mark with one bright corner. White on every teal or navy surface. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" prefetch={false} onClick={onClick} aria-label="Brightside Dental home" className="inline-flex min-h-11 items-center gap-2.5">
      <svg aria-hidden="true" width="30" height="34" viewBox="4 3 28 28" className="shrink-0">
        <path
          d="M18 8.5c-2.4-2.4-5.4-3.4-7.8-2.4C7.6 7.3 6 10 6 13.7c0 3.4.7 5.4 1.6 8.4.6 2.1 1.1 4.5 1.4 6.8.3 2.1 1.4 3.3 2.6 3.3 1.4 0 2-.7 2.4-3.6.5-2.4.9-4.7 2.5-4.7s2 2.3 2.5 4.7c.4 2.2 1 3.6 2.4 3.6 1.2 0 2.3-1.2 2.6-3.3.3-2.3.8-4.7 1.4-6.8.9-3 1.6-5 1.6-8.4 0-3.7-1.6-6.4-4.2-7.6C20.4 5.1 20.4 5.1 18 8.5Z"
          transform="translate(1.6 -2)"
          fill="#fff"
        />
        <circle cx="24.5" cy="9.5" r="3" fill="#FFC93C" />
      </svg>
      <span className="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-white">Brightside</span>
    </Link>
  );
}
