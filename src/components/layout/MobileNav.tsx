"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // close on navigation (adjust state during render)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-butter-soft"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
        </svg>
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-0 z-50 flex flex-col bg-butter" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between border-b-2 border-charcoal/15 px-4 py-2.5">
            <Image src="/images/logo.jpg" alt="Bee Manx" width={2000} height={692} className="h-12 w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-butter-soft"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="space-y-1">
              {links.map((l, i) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={`block rounded-[14px_4px_14px_4px] px-4 py-4 text-2xl font-semibold transition-colors ${
                      pathname === l.href ? "bg-butter-soft text-honey-deep" : "text-charcoal hover:bg-butter-soft"
                    }`}
                  >
                    <span className="mr-3 text-sm font-bold text-meadow">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link
                  href="/bee-removal"
                  className="block rounded-[14px_4px_14px_4px] border-2 border-charcoal px-4 py-4 text-xl font-semibold text-charcoal"
                >
                  Bee Removal Service
                </Link>
              </li>
            </ul>
          </nav>

          <p className="border-t-2 border-charcoal/15 px-6 py-4 text-center text-sm font-semibold text-charcoal-soft">
            A little local buzz, a whole lot of heart.
          </p>
        </div>
      )}
    </div>
  );
}
