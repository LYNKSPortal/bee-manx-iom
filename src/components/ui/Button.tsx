import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const styles = {
  primary:
    "bg-charcoal text-cream hover:bg-honey-deep hover:text-charcoal shadow-[var(--shadow-soft)]",
  honey:
    "bg-honey text-charcoal hover:bg-butter border-2 border-charcoal shadow-[var(--shadow-soft)]",
  outline:
    "border-2 border-charcoal text-charcoal hover:bg-butter-soft",
  ghost: "text-charcoal underline decoration-honey decoration-2 underline-offset-4 hover:decoration-charcoal",
} as const;

const base =
  "inline-flex items-center justify-center gap-2 font-semibold text-base px-6 py-3 rounded-[14px_4px_14px_4px] transition-colors duration-200 cursor-pointer";

type Variant = keyof typeof styles;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className"
>) {
  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: { variant?: Variant; className?: string; children: ReactNode } & ComponentProps<"button">) {
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
