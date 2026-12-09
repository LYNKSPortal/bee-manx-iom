import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import { Section } from "@/components/ui/Section";
import Mascot from "@/components/Mascot";
import FlyingBee from "@/components/FlyingBee";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Bee Manx, beekeeping supplies on the Isle of Man. Find us on Facebook or WhatsApp, or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <Section tone="butter" className="px-6 py-14">
        <div className="relative mx-auto max-w-4xl text-center">
          <FlyingBee className="bee-float absolute -top-2 right-2 w-14 sm:right-16" />
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-meadow-deep">
            Say hello
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            We&rsquo;d love to <span className="underline-sketch">hear from you</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            Questions about products, orders, bees or getting started, pick
            whichever way suits you best.
          </p>
        </div>
      </Section>
      <div className="edge-scallop bg-butter" style={{ ["--scallop-color" as string]: "var(--color-cream)" }} />

      <Section tone="cream" className="px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* channels */}
          <div className="space-y-5">
            <a
              href="https://facebook.com/Bee.Manx"
              target="_blank"
              rel="noopener noreferrer"
              className="card-lift flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-butter-soft p-5 shadow-[var(--shadow-soft)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-xl font-bold text-butter">
                f
              </span>
              <div>
                <p className="text-lg font-semibold">Facebook</p>
                <p className="text-sm text-charcoal-soft">facebook.com/Bee.Manx, message us any time</p>
              </div>
            </a>

            <a
              href="https://wa.me/447624400704"
              className="card-lift flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-butter-soft p-5 shadow-[var(--shadow-soft)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-meadow text-cream">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                  <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm0 2a7 7 0 1 1-3.6 13l-.4-.2-2.7.7.7-2.6-.3-.4A7 7 0 0 1 12 5Zm-2.5 3.5c-.3 0-.7.3-.9.7-.6 1-.3 2.4.6 3.6 1 1.4 2.4 2.5 4 2.9 1.2.3 2.2 0 2.7-.7.2-.3.3-.8.2-1l-1.4-.6c-.3-.1-.6 0-.8.3l-.5.6c-1-.4-2-1.2-2.7-2.2l.6-.6c.2-.2.3-.5.2-.8l-.5-1.4c-.1-.3-.4-.5-.7-.5Z" />
                </svg>
              </span>
              <div>
                <p className="text-lg font-semibold">WhatsApp</p>
                {/* TODO: verify WhatsApp number & international format before launch */}
                <p className="text-sm text-charcoal-soft">Message us on WhatsApp, details being confirmed</p>
              </div>
            </a>

            <div className="relative rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-parchment p-5">
              <Mascot alt="" className="absolute -top-8 right-4 h-20 w-auto" />
              <p className="text-lg font-semibold">Prefer to talk it through?</p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">
                If you&rsquo;re not sure what you need, a quick message is often
                the easiest way to start. We&rsquo;ll point you in the right
                direction, no pressure, no jargon.
              </p>
            </div>

            <FlyingBee className="bee-float mx-auto w-14 opacity-80" />
          </div>

          {/* form */}
          <div className="rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-butter-soft p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <h2 className="mb-5 text-2xl font-semibold">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
