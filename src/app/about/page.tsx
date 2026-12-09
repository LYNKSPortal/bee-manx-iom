import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Section, FlightDivider } from "@/components/ui/Section";
import { Hive } from "@/components/illustrations";
import Mascot from "@/components/Mascot";
import FlyingBee from "@/components/FlyingBee";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Bee Manx is a small independent beekeeping supplies shop on the Isle of Man, helping beginners and experienced beekeepers alike.",
};

function ImagePlaceholder({ caption, className = "" }: { caption: string; className?: string }) {
  return (
    <figure className={`border-sketch honeycomb-bg bg-butter-soft p-6 text-center ${className}`}>
      <Hive className="mx-auto h-32 w-auto opacity-70" />
      <figcaption className="mt-3 text-xs italic text-charcoal-soft">
        {caption}, photograph coming soon
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <>
      <Section tone="butter" className="px-6 py-14">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-meadow-deep">
            About us
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            A small shop, <span className="underline-sketch">a big love of bees</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            Bee Manx is an independent beekeeping supplies business on the Isle
            of Man, for the beekeepers, the bee-curious and everyone in between.
          </p>
        </div>
      </Section>
      <div className="edge-scallop bg-butter" style={{ ["--scallop-color" as string]: "var(--color-cream)" }} />

      <Section tone="cream" className="px-6 py-14">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">What we do</h2>
            <p className="mt-4 leading-relaxed text-charcoal-soft">
              We supply quality beekeeping equipment across the Isle of Man:
              beehives and nucs, protective clothing, tools, honey jars, hive
              accessories and the everyday essentials that keep colonies, and
              beekeepers, happy.
            </p>
            <p className="mt-3 leading-relaxed text-charcoal-soft">
              Our shelves cater to everyone from folk taking their very first
              look inside a hive to experienced beekeepers who know exactly what
              they&rsquo;re after. If you&rsquo;re not sure what you need,
              that&rsquo;s our favourite kind of conversation.
            </p>

            <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">
              Rooted in the Island
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal-soft">
              The Isle of Man has a beekeeping community all of its own, and
              we&rsquo;re proud to be part of it. Being local means we understand
              Island conditions, the weather, the forage, the seasons, and it
              means the kit you need is right here, not a week away on a boat.
            </p>
            <p className="mt-3 leading-relaxed text-charcoal-soft">
              We believe beekeeping should feel welcoming, not daunting. So
              whether you drop in for a single jar or you&rsquo;re outfitting a
              whole new apiary, you&rsquo;ll get the same friendly help.
            </p>

            <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">
              Every step of the journey
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal-soft">
              From your first veil to your fiftieth frame, we want Bee Manx to be
              the place you turn to. And if bees ever turn up somewhere they
              shouldn&rsquo;t, our bee removal service is there to help them find
              a better home.
            </p>
          </div>

          <div className="space-y-6">
            <ImagePlaceholder caption="The Bee Manx team at work" />
            <ImagePlaceholder caption="Hives in the Manx countryside" />
            <ImagePlaceholder caption="Inside the shop" />
          </div>
        </div>
      </Section>

      <FlightDivider />

      <Section tone="parchment" className="px-6 py-16">
        <div className="relative mx-auto max-w-4xl text-center">
          <FlyingBee className="bee-float absolute -top-8 right-4 w-16" />
          <Mascot alt="" className="mx-auto h-32 w-auto" />
          <h2 className="mt-5 text-3xl font-semibold leading-tight">
            Fancy a chat about bees?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-charcoal-soft">
            Questions big or small, about kit, colonies or getting started , 
            we&rsquo;re always happy to help.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact" variant="primary">Contact us</ButtonLink>
            <ButtonLink href="/shop" variant="outline">Browse the shop</ButtonLink>
          </div>
          <div className="pointer-events-none mt-8 flex justify-center gap-6 opacity-80" aria-hidden>
            <FlyingBee className="bee-float w-14" />
          </div>
        </div>
      </Section>
    </>
  );
}
