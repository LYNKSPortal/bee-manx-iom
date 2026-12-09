import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Section, FlightDivider } from "@/components/ui/Section";
import Mascot from "@/components/Mascot";
import FlyingBee from "@/components/FlyingBee";

export const metadata: Metadata = {
  title: "Bee Removal Service",
  description:
    "Found a swarm or an unwelcome colony? Bee Manx offers a bee removal service on the Isle of Man, get in touch and we'll talk it through.",
};

export default function BeeRemovalPage() {
  return (
    <>
      <Section tone="butter" className="px-6 py-14">
        <div className="relative mx-auto max-w-4xl text-center">
          <FlyingBee className="bee-float absolute -top-2 left-2 w-14 sm:left-16" />
          <FlyingBee className="bee-float-slow absolute -top-2 right-2 w-14 sm:right-16" />
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-manx">
            Bee removal service
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Found some <span className="underline-sketch">unexpected visitors</span>?
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            A swarm on a gatepost or bees setting up home where they
            shouldn&rsquo;t can be unsettling, but it&rsquo;s usually very
            fixable, and the bees can go on to a proper home.
          </p>
        </div>
      </Section>
      <div className="edge-scallop bg-butter" style={{ ["--scallop-color" as string]: "var(--color-cream)" }} />

      <Section tone="cream" className="px-6 py-14">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">What to do first</h2>
            <ol className="mt-5 space-y-4">
              {[
                "Keep calm and keep your distance, a swarm is usually at its most docile, but give it space.",
                "Don't spray, poke or try to move them yourself.",
                "Take a photo if you safely can, it helps us understand what you're looking at.",
                "Get in touch and tell us where they are and how long they've been there.",
              ].map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-honey text-sm font-bold text-charcoal">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed text-charcoal-soft">{step}</p>
                </li>
              ))}
            </ol>

            {/* Editable area, owner to confirm service details */}
            <div className="mt-8 rounded-[var(--radius-card)] border-2 border-dashed border-charcoal/30 bg-parchment p-5 text-sm leading-relaxed text-charcoal-soft">
              <p className="font-semibold text-charcoal">For the Bee Manx team:</p>
              <p className="mt-1">
                Add confirmed service details here, coverage area, any charges,
                typical response arrangements and what happens to the bees
                afterwards. Nothing here should promise response times or
                guarantees until confirmed.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border-sketch honeycomb-bg bg-butter-soft p-6 text-center">
              <Mascot variant="scene" alt="The Bee Manx gnome beside a honey barrel and Manx flag" className="mx-auto h-36 w-auto" />
              <p className="mt-3 text-sm italic text-charcoal-soft">
                Every colony deserves a proper home
              </p>
            </div>
            <div className="rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-butter-soft p-6">
              <h2 className="text-xl font-semibold">Ready when you are</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                The sooner we know, the easier it usually is, send us a message
                with a photo and a location and we&rsquo;ll take it from there.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="honey">Enquire about bee removal</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <FlightDivider />

      <Section tone="cream" className="px-6 py-14">
        <div className="mx-auto max-w-2xl text-center">
          <Mascot alt="" className="mx-auto h-32 w-auto" />
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            Not sure if it&rsquo;s bees, wasps or something else entirely? Send a
            photo anyway, we&rsquo;d rather you asked.
          </p>
        </div>
      </Section>
    </>
  );
}
