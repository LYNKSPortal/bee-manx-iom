"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
  draft?: boolean;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <ul className="space-y-3">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <li
            key={item.q}
            className="overflow-hidden rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-cream"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg font-semibold transition-colors hover:bg-butter-soft"
            >
              <span>
                {item.q}
                {item.draft && (
                  <span className="ml-2 align-middle text-xs font-bold uppercase tracking-wide text-manx">
                    details being confirmed
                  </span>
                )}
              </span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className={`h-5 w-5 shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            {open && (
              <div className="border-t border-charcoal/10 px-5 pb-5 pt-3 leading-relaxed text-charcoal-soft">
                {item.a}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
