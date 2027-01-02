import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "outline-white";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60 text-center [&>svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-sun text-navy hover:bg-sun-dark",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  ghost: "border-2 border-white text-white hover:bg-white hover:text-navy",
  "outline-white": "border-2 border-white text-white hover:bg-white hover:text-navy",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2.5 min-h-[44px]",
  md: "text-[0.95rem] px-5 py-3 min-h-[46px]",
  lg: "text-base px-7 py-3.5 min-h-[52px]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type AsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type AsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps | "href"> & {
    href: string;
  };

export function Button(props: AsButton | AsLink) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as AsLink;
    // External / tel / mailto links use a plain anchor.
    const isInternal = href.startsWith("/") && !href.startsWith("//");
    if (isInternal) {
      return (
        <Link href={href} prefetch={href === "/" ? false : undefined} className={classes} {...(linkRest as object)}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...(linkRest as object)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
