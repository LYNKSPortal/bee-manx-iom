import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading, FlightDivider } from "@/components/ui/Section";
import { Hive, Veil, Smoker, Jar, HoneyPot } from "@/components/illustrations";
import Mascot from "@/components/Mascot";
import FlyingBee from "@/components/FlyingBee";
import { categories, featuredProducts } from "@/lib/products";
import ProductCard from "@/components/shop/ProductCard";

const categoryArt = { hive: Hive, veil: Veil, smoker: Smoker, jar: Jar, pot: HoneyPot };

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-butter">
        <div className="honeycomb-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        {/* a few bees drifting around the whole hero */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <FlyingBee className="bee-float absolute left-[6%] top-[18%] w-10 sm:w-14" />
          <FlyingBee className="bee-float-slow absolute left-[42%] top-[8%] w-9 sm:w-12" />
          <FlyingBee className="bee-float absolute bottom-[22%] left-[30%] w-8 sm:w-11" />
          <FlyingBee className="bee-float-slow absolute bottom-[12%] right-[38%] w-9 sm:w-12" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 sm:py-32 lg:py-40 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-meadow-deep">
              Beekeeping supplies · Isle of Man
            </p>
            <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              Everything for your hive,{" "}
              <span className="underline-sketch">right here</span> on the Island.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal-soft">
              Bee Manx is a small independent shop supplying hives, clothing,
              tools and all the essentials, whether you&rsquo;re a seasoned
              beekeeper or just wondering where to begin.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/shop" variant="honey">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <circle cx="9" cy="20" r="1.6" />
                  <circle cx="17" cy="20" r="1.6" />
                  <path d="M3 4h2l2.6 11.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 2-1.6L20 8H6" />
                </svg>
                Explore the Shop
              </ButtonLink>
              <ButtonLink href="/about" variant="outline">Get to Know Us</ButtonLink>
            </div>
          </div>

          {/* illustrated composition, the world inside the logo */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
            <Mascot
              variant="scene"
              alt=""
              priority
              className="mx-auto w-full max-w-lg drop-shadow-[0_18px_24px_rgb(36_34_29/0.18)]"
            />
            <FlyingBee className="bee-float absolute -left-2 top-4 w-16 sm:w-20" />
            <FlyingBee className="bee-float-slow absolute -right-1 top-24 w-14 sm:w-16" />
          </div>
        </div>
        <div className="edge-scallop relative" style={{ ["--scallop-color" as string]: "var(--color-cream)" }} />
      </section>

      {/* ── Values ───────────────────────────────────────────── */}
      <Section tone="cream" className="px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Proudly Manx", "A small local business, rooted in the Island's beekeeping community."],
            ["Quality Kit", "Hives, clothing and tools we'd happily use in our own apiary."],
            ["A Friendly Word", "Real advice from real people, no question too small."],
            ["All Welcome", "From your very first veil to your fiftieth season."],
          ].map(([title, copy]) => (
            <div key={title} className="px-2">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <FlightDivider />

      {/* ── Explore our hive ─────────────────────────────────── */}
      <Section tone="cream" className="px-6 py-16">
        <SectionHeading
          eyebrow="Explore our hive"
          title="Whatever your bees need"
          intro="Five little corners of the shop, each stocked with the kit that keeps Island hives humming."
        />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((c, i) => {
            const Art = categoryArt[c.illustration];
            return (
              <Link
                key={c.slug}
                href={`/shop?category=${c.slug}`}
                className={`card-lift group flex flex-col items-center rounded-[var(--radius-card)] border-2 border-charcoal/15 px-5 pb-6 pt-7 text-center shadow-[var(--shadow-soft)] ${
                  i % 2 ? "bg-parchment" : "bg-butter-soft"
                }`}
              >
                <Art className="h-24 w-24 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
                <h3 className="mt-4 text-lg font-semibold leading-snug">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{c.tagline}</p>
                <span className="mt-3 text-sm font-semibold text-honey-deep underline-offset-4 group-hover:underline">
                  Browse →
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* ── Editorial intro ──────────────────────────────────── */}
      <Section tone="parchment" className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="relative order-2 mx-auto w-full max-w-sm lg:order-1" aria-hidden>
            <div className="honeycomb-bg border-sketch bg-cream p-8">
              <Mascot variant="scene" alt="The Bee Manx beekeeper gnome, Manx flag and honey pots" className="mx-auto h-56 w-auto" />
              <p className="mt-4 text-center text-sm italic text-charcoal-soft">
                Your friendly neighbourhood beekeeper
              </p>
            </div>
            <FlyingBee className="bee-float absolute -right-4 top-6 w-14" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-meadow">
              About Bee Manx
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              A little shop with a <span className="underline-sketch">big love of bees</span>
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal-soft">
              Bee Manx began with a simple idea: that Island beekeepers
              shouldn&rsquo;t have to order everything from across the water. We
              stock the essentials, hives, nucs, clothing, jars and all the odds
              and ends, so you can spend less time waiting on deliveries and
              more time with your bees.
            </p>
            <p className="mt-3 leading-relaxed text-charcoal-soft">
              Whether you&rsquo;re keeping a single hive in the garden or running
              a whole apiary, we&rsquo;re always happy to help you find what you
              need.
            </p>
            <ButtonLink href="/about" variant="ghost" className="mt-5 px-0">
              Read our story →
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* ── Featured products ────────────────────────────────── */}
      <Section tone="cream" className="px-6 py-16">
        <SectionHeading
          eyebrow="From the shelves"
          title="Handpicked for your hive"
          intro="A little taste of what's in the shop, pop in or get in touch for our full range."
        />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.slice(0, 6).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm italic text-charcoal-soft">
          A wee taster, the full range lives in the shop.
        </p>
        <div className="mt-4 text-center">
          <ButtonLink href="/shop" variant="outline">See everything in the shop</ButtonLink>
        </div>
      </Section>

      {/* ── Bee removal ──────────────────────────────────────── */}
      <Section tone="butter" className="px-6 py-16">
        <div className="border-sketch mx-auto grid max-w-6xl items-center gap-8 bg-cream p-8 shadow-[var(--shadow-soft)] sm:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-manx">
              Bee removal service
            </p>
            <h2 className="text-3xl font-semibold leading-tight">
              Found some unexpected visitors?
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-charcoal-soft">
              A swarm or an unwelcome colony can be a surprise, but bees are
              precious, and they deserve a careful hand. Get in touch and
              we&rsquo;ll talk you through what we can do to help.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <ButtonLink href="/bee-removal" variant="primary">About bee removal</ButtonLink>
              <ButtonLink href="/contact" variant="ghost" className="px-0">Contact us →</ButtonLink>
            </div>
          </div>
          <FlyingBee className="bee-float mx-auto hidden w-32 sm:block" />
        </div>
      </Section>

      {/* ── New to beekeeping ────────────────────────────────── */}
      <Section tone="cream" className="px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Thinking about keeping bees?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            Everyone starts somewhere, usually with a head full of questions and
            no idea which end of a hive tool is which. That&rsquo;s completely
            fine. Tell us what you&rsquo;re hoping to do and we&rsquo;ll help you
            figure out what you actually need (and what can wait).
          </p>
          <p className="mt-3 text-lg leading-relaxed text-charcoal-soft">
            Can&rsquo;t find a particular product? Just ask, if we don&rsquo;t
            stock it, we may be able to point you in the right direction.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/faqs" variant="outline">Read the FAQs</ButtonLink>
            <ButtonLink href="/contact" variant="honey">Ask us anything</ButtonLink>
          </div>
        </div>
      </Section>

      <FlightDivider />

      {/* ── Seasonal notice ──────────────────────────────────── */}
      <Section tone="cream" className="px-6 pb-16 pt-4">
        <div className="border-sketch mx-auto flex max-w-4xl items-start gap-5 bg-parchment p-6 sm:p-8">
          <HoneyPot className="h-16 w-auto shrink-0" />
          <div>
            <h2 className="text-xl font-semibold">A note from the shop</h2>
            {/* Editable seasonal notice, update as the season turns */}
            <p className="mt-2 leading-relaxed text-charcoal-soft">
              The season&rsquo;s always turning in beekeeping. Keep an eye on this
              space for new arrivals, seasonal essentials and the odd bit of
              timely advice, or follow us on{" "}
              <a
                href="https://facebook.com/Bee.Manx"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-honey-deep underline underline-offset-4"
              >
                Facebook
              </a>{" "}
              for the latest buzz.
            </p>
          </div>
        </div>
      </Section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <Section tone="green" className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-8 text-center sm:grid-cols-[auto_1fr] sm:text-left">
          <Mascot alt="" className="mx-auto h-36 w-auto" />
          <div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              There&rsquo;s always room for another bee in our hive.
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-cream/85">
              Whether you&rsquo;re after supplies, advice or just a friendly
              natter about bees, we&rsquo;d love to hear from you.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 sm:justify-start">
              <ButtonLink href="/contact" variant="honey">Get in touch</ButtonLink>
              <ButtonLink href="/shop" variant="outline" className="border-cream text-cream hover:bg-cream/10">
                Browse the shop
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
