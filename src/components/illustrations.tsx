import type { SVGProps } from "react";

/**
 * Hand-drawn style brand illustrations for Bee Manx.
 * These are lightweight inline SVGs styled with the brand palette.
 * Wherever the original artwork exists (logo, gnome), drop the real
 * asset into /public/images and swap these components for <Image>.
 */

type P = SVGProps<SVGSVGElement> & { title?: string };

const base = (title: string | undefined, props: P) => ({
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": title ? undefined : true,
  role: title ? ("img" as const) : undefined,
  ...props,
});

export function Bee({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 64 48" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M6 40 Q 16 20 30 30"
        stroke="var(--color-charcoal)"
        strokeWidth="1.6"
        strokeDasharray="2.5 4.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <ellipse
        cx="44"
        cy="24"
        rx="14"
        ry="10"
        fill="var(--color-honey)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
      />
      <path
        d="M38 15.5 v17 M46 14.5 v19 M52 17 v14"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
      />
      <ellipse
        cx="36"
        cy="12"
        rx="7"
        ry="10"
        fill="#fff"
        opacity="0.9"
        stroke="var(--color-charcoal)"
        strokeWidth="1.6"
        transform="rotate(-28 36 12)"
      />
      <ellipse
        cx="52"
        cy="10"
        rx="6"
        ry="9"
        fill="#fff"
        opacity="0.9"
        stroke="var(--color-charcoal)"
        strokeWidth="1.6"
        transform="rotate(28 52 10)"
      />
    </svg>
  );
}

export function Wildflower({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 48 96" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M24 94 Q 20 60 26 34"
        stroke="var(--color-meadow)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M24 74 Q 14 66 10 58 M24 66 Q 34 58 38 50"
        stroke="var(--color-meadow)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="translate(26 26)">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse
            key={r}
            cx="0"
            cy="-8"
            rx="4"
            ry="8"
            fill="var(--color-butter)"
            stroke="var(--color-charcoal)"
            strokeWidth="1.4"
            transform={`rotate(${r})`}
          />
        ))}
        <circle r="5" fill="var(--color-honey-deep)" stroke="var(--color-charcoal)" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function RedFlower({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 40 80" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M20 78 Q 16 50 22 28"
        stroke="var(--color-meadow)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g transform="translate(22 20)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse
            key={r}
            cx="0"
            cy="-7"
            rx="4.5"
            ry="7"
            fill="var(--color-manx)"
            stroke="var(--color-charcoal)"
            strokeWidth="1.2"
            transform={`rotate(${r})`}
          />
        ))}
        <circle r="4" fill="var(--color-honey)" stroke="var(--color-charcoal)" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function HoneyPot({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 80 72" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M20 26 h40 l-7 40 q-13 6 -26 0 Z"
        fill="var(--color-honey)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse
        cx="40"
        cy="26"
        rx="20"
        ry="6"
        fill="var(--color-honey-deep)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
      />
      <path
        d="M30 34 q4 8 -2 14 M48 34 q-3 9 2 16"
        stroke="var(--color-charcoal)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function Hive({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 90 84" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M12 34 Q 45 6 78 34 Z"
        fill="var(--color-parchment-deep)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g stroke="var(--color-charcoal)" strokeWidth="2.5" fill="var(--color-parchment)">
        <rect x="16" y="34" width="58" height="12" rx="2" />
        <rect x="20" y="46" width="50" height="12" rx="2" />
        <rect x="16" y="58" width="58" height="12" rx="2" />
      </g>
      <rect x="40" y="63" width="10" height="7" rx="2" fill="var(--color-charcoal)" />
      <path d="M20 78 h50" stroke="var(--color-charcoal)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Smoker({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 80 84" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M22 34 h30 v36 a4 4 0 0 1 -4 4 h-22 a4 4 0 0 1 -4 -4 Z"
        fill="var(--color-parchment-deep)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
      />
      <path d="M22 34 L14 18 h20 l6 16 Z" fill="var(--color-honey)" stroke="var(--color-charcoal)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M52 44 h10 v22 h-10" fill="var(--color-parchment)" stroke="var(--color-charcoal)" strokeWidth="2.5" />
      <path
        d="M24 12 q4 -6 0 -10 M32 12 q4 -6 0 -10"
        stroke="var(--color-charcoal)"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function Jar({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 64 80" {...base(title, props)}>
      {title && <title>{title}</title>}
      <rect x="14" y="24" width="36" height="48" rx="8" fill="var(--color-honey)" stroke="var(--color-charcoal)" strokeWidth="2.5" />
      <rect x="16" y="12" width="32" height="12" rx="4" fill="var(--color-parchment-deep)" stroke="var(--color-charcoal)" strokeWidth="2.5" />
      <rect x="20" y="38" width="24" height="16" rx="3" fill="var(--color-cream)" stroke="var(--color-charcoal)" strokeWidth="1.5" />
      <path d="M26 44 h12 M28 49 h8" stroke="var(--color-charcoal)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Veil({ title, ...props }: P) {
  return (
    <svg viewBox="0 0 72 84" {...base(title, props)}>
      {title && <title>{title}</title>}
      <path
        d="M16 26 a20 14 0 0 1 40 0"
        fill="var(--color-butter)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
      />
      <path
        d="M16 26 q-2 30 8 44 q12 8 24 0 q10 -14 8 -44"
        fill="var(--color-cream)"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
      />
      <g stroke="var(--color-charcoal)" strokeWidth="0.8" opacity="0.35">
        <path d="M22 34 h28 M22 42 h28 M22 50 h28 M22 58 h28" />
        <path d="M28 28 v38 M36 28 v42 M44 28 v38" />
      </g>
    </svg>
  );
}

export function Gnome({ title, ...props }: P) {
  // Placeholder mascot, replace with the original illustrated
  // beekeeping gnome from the Bee Manx logo artwork.
  return (
    <svg viewBox="0 0 120 150" {...base(title, props)}>
      {title && <title>{title}</title>}
      <ellipse cx="60" cy="142" rx="40" ry="7" fill="var(--color-charcoal)" opacity="0.12" />
      <path
        d="M60 6 Q 104 46 98 96 L 22 96 Q 16 46 60 6 Z"
        fill="var(--color-butter)"
        stroke="var(--color-charcoal)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="72" r="20" fill="#F6D9B8" stroke="var(--color-charcoal)" strokeWidth="3" />
      <path
        d="M39 80 Q 60 122 81 80 Q 74 114 60 119 Q 46 114 39 80 Z"
        fill="#fff"
        stroke="var(--color-charcoal)"
        strokeWidth="3"
      />
      <circle cx="53" cy="70" r="2.2" fill="var(--color-charcoal)" />
      <circle cx="67" cy="70" r="2.2" fill="var(--color-charcoal)" />
      <path
        d="M22 96 h76 l-7 42 h-62 Z"
        fill="var(--color-meadow)"
        stroke="var(--color-charcoal)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M48 118 h24" stroke="var(--color-charcoal)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

export function ThreeLegs({ title, ...props }: P) {
  // Simplified Manx triskelion detail for footer flourishes.
  return (
    <svg viewBox="0 0 60 60" {...base(title, props)}>
      {title && <title>{title}</title>}
      <g
        stroke="var(--color-manx)"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        transform="translate(30 30)"
      >
        <path d="M0 0 Q 12 -16 24 -14" />
        <path d="M0 0 Q 18 8 16 22" />
        <path d="M0 0 Q -16 8 -22 20" />
      </g>
      <circle cx="30" cy="30" r="4" fill="var(--color-manx)" />
    </svg>
  );
}

export function HoneycombCell(props: P) {
  return (
    <svg viewBox="0 0 56 64" {...base("Honeycomb", props)}>
      <path
        d="M28 2 L54 17 V47 L28 62 L2 47 V17 Z"
        fill="var(--color-butter-soft)"
        stroke="var(--color-honey-deep)"
        strokeWidth="2"
      />
    </svg>
  );
}
