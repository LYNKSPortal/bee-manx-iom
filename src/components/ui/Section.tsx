import type { ReactNode } from "react";
import FlyingBee from "@/components/FlyingBee";

/** Illustrated section divider, a dotted bee flight path. */
export function FlightDivider() {
  return (
    <div aria-hidden className="mx-auto flex max-w-4xl items-center gap-3 px-6 py-2">
      <span className="flight-path flex-1" />
      <FlyingBee className="w-9 shrink-0" />
      <span className="flight-path flex-1" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-10 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-meadow">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
        <span className="underline-sketch">{title}</span>
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">{intro}</p>}
    </div>
  );
}

export function Section({
  tone = "cream",
  className = "",
  children,
}: {
  tone?: "cream" | "parchment" | "butter" | "green";
  className?: string;
  children: ReactNode;
}) {
  const tones = {
    cream: "bg-cream",
    parchment: "bg-parchment",
    butter: "bg-butter",
    green: "bg-meadow text-cream",
  };
  return <section className={`${tones[tone]} ${className}`}>{children}</section>;
}
