import Image from "next/image";
import Link from "next/link";
import { ThreeLegs } from "@/components/illustrations";
import CopyrightYear from "./CopyrightYear";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <Image
              src="/logo/landscape-version.jpg"
              alt="Bee Manx"
              width={2000}
              height={692}
              className="h-16 w-auto rounded-lg"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/80">
              Quality beekeeping supplies for beginners and experienced
              beekeepers, from a small independent shop on the Isle of Man.
            </p>
            <ThreeLegs className="mt-4 h-9 w-9 opacity-90" />
          </div>

          {/* explore */}
          <nav aria-label="Footer">
            <h2 className="text-lg font-semibold text-butter">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Shop", "/shop"],
                ["FAQs", "/faqs"],
                ["Bee Removal Service", "/bee-removal"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-cream/80 underline-offset-4 transition-colors hover:text-butter hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* get in touch */}
          <div>
            <h2 className="text-lg font-semibold text-butter">Get in Touch</h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-cream/80">
              <a
                href="https://www.bing.com/maps?where1=Smeale%20Old%20Chapel%2C%20IM7%203EB"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-butter hover:underline"
              >
                Smeale Old Chapel, IM7 3EB
                <br />
                Isle of Man
              </a>
            </address>
            <p className="mt-2 text-xs font-semibold text-cream/60">
              Curbside pickup · Online booking · Delivery
            </p>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              <li>
                <a
                  href="tel:+447624400704"
                  className="underline-offset-4 transition-colors hover:text-butter hover:underline"
                >
                  0044 7624 400704
                </a>
              </li>
              <li>
                <a
                  href="mailto:bee.manx23@gmail.com"
                  className="underline-offset-4 transition-colors hover:text-butter hover:underline"
                >
                  bee.manx23@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/Bee.Manx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-butter hover:underline"
                >
                  Facebook: Bee.Manx
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/447624400704"
                  className="underline-offset-4 transition-colors hover:text-butter hover:underline"
                >
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>

          {/* shop */}
          <nav aria-label="Shop categories">
            <h2 className="text-lg font-semibold text-butter">In the Shop</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ["Beehives & Nucs", "beehives-nucs"],
                ["Clothing", "clothing"],
                ["Tools & Equipment", "tools-equipment"],
                ["Honey Jars", "honey-jars-accessories"],
                ["Hive Care", "hive-care-supplies"],
              ].map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    href={`/shop?category=${slug}`}
                    className="text-cream/80 underline-offset-4 transition-colors hover:text-butter hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-cream/15 pt-6 text-center text-xs text-cream/60 sm:flex-row sm:justify-between sm:text-left">
          <p>© <CopyrightYear /> Bee Manx · Isle of Man</p>
          {/* Draft legal links, content pending owner approval */}
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-butter hover:underline">Privacy Policy</Link></li>
            <li><Link href="/cookies" className="hover:text-butter hover:underline">Cookie Policy</Link></li>
            <li><Link href="/terms" className="hover:text-butter hover:underline">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
