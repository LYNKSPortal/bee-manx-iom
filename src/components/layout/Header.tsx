import Image from "next/image";
import Link from "next/link";
import MobileNav from "./MobileNav";
import BasketLink from "./BasketLink";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/shop", label: "Shop" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      {/* friendly announcement strip */}
      <div className="bg-charcoal px-4 py-1.5 text-center text-[13px] font-semibold tracking-wide text-butter">
        <p className="hidden sm:block">
          Proudly serving the Isle of Man&rsquo;s beekeeping community
        </p>
        <p className="sm:hidden">A little local buzz, a whole lot of heart</p>
      </div>

      <div className="border-b-2 border-charcoal/15 bg-butter shadow-[var(--shadow-soft)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* shop-signage logo */}
          <Link href="/" className="shrink-0" aria-label="Bee Manx, home">
            <Image
              src="/logo/landscape-version.jpg"
              alt="Bee Manx"
              width={2000}
              height={692}
              priority
              className="h-16 w-auto sm:h-24"
            />
          </Link>

          {/* desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group relative px-4 py-2 text-[17px] font-semibold text-charcoal transition-colors hover:text-honey-deep"
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-4 -bottom-0.5 h-[3px] origin-left scale-x-0 rounded-full bg-honey-deep transition-transform duration-200 group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/bee-removal"
                  className="group relative px-4 py-2 text-[17px] font-semibold text-charcoal transition-colors hover:text-honey-deep"
                >
                  Bee Removal
                  <span
                    aria-hidden
                    className="absolute inset-x-4 -bottom-0.5 h-[3px] origin-left scale-x-0 rounded-full bg-honey-deep transition-transform duration-200 group-hover:scale-x-100"
                  />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <BasketLink />
            <MobileNav links={navLinks} />
          </div>
        </div>
      </div>
    </header>
  );
}
