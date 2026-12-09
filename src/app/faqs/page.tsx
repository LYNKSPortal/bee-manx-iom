import type { Metadata } from "next";
import FaqAccordion, { type FaqItem } from "@/components/faq/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { Section, FlightDivider } from "@/components/ui/Section";
import Mascot from "@/components/Mascot";
import FlyingBee from "@/components/FlyingBee";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about beekeeping supplies, ordering, bee removal and getting started, from Bee Manx on the Isle of Man.",
};

const groups: { title: string; items: FaqItem[] }[] = [
  {
    title: "Getting started with beekeeping",
    items: [
      {
        q: "I'm new to beekeeping, where should I start?",
        a: "A friendly word of advice goes a long way. Start by getting in touch or popping in for a chat, we'll talk through what you're hoping to do and help you work out what you actually need. You don't have to buy everything at once.",
      },
      {
        q: "Do you supply beekeepers across the Isle of Man?",
        a: "Yes, Bee Manx serves beekeepers and bee enthusiasts right across the Island, from complete beginners to long-established apiarists.",
      },
      {
        q: "Can you help if I'm not sure what equipment I need?",
        a: "Absolutely, that's one of our favourite questions. Tell us about your plans and we'll point you towards the essentials and let you know what can wait.",
      },
    ],
  },
  {
    title: "Products & equipment",
    items: [
      {
        q: "What types of beekeeping equipment do you supply?",
        a: "We stock beehives and nucs, protective clothing, tools and equipment, honey jars and accessories, plus hive care products and everyday supplies.",
      },
      {
        q: "Can I contact you if I can't find a particular product?",
        a: "Of course. If something isn't listed or stocked, get in touch, we may be able to source it for you or suggest a good alternative.",
      },
      {
        q: "Are the prices and stock levels on the website live?",
        a: "Not yet, our online shop is being prepared. Product listings and prices shown are samples while we get everything ready, so please check with us for current availability and pricing.",
        draft: true,
      },
    ],
  },
  {
    title: "Ordering & collection",
    items: [
      {
        q: "How do I place an order?",
        a: "For now, the simplest way is to get in touch via the contact page, Facebook or WhatsApp and let us know what you're after. Online ordering is coming soon.",
        draft: true,
      },
      {
        q: "Do you deliver, or can I collect?",
        a: "Delivery and collection arrangements are being finalised, this answer will be updated once confirmed. In the meantime, just ask and we'll sort something out.",
        draft: true,
      },
      {
        q: "What about payment and returns?",
        a: "Payment options and our returns policy are being confirmed and will be published here soon.",
        draft: true,
      },
    ],
  },
  {
    title: "Bee removal",
    items: [
      {
        q: "Can you help with bee removal?",
        a: "Yes, Bee Manx offers a bee removal service. If you've found a swarm or a colony somewhere it shouldn't be, visit our Bee Removal page or contact us and we'll talk through the options.",
      },
    ],
  },
  {
    title: "General enquiries",
    items: [
      {
        q: "How can I get in touch with Bee Manx?",
        a: "You can reach us through the contact form on this website, on Facebook at facebook.com/Bee.Manx, or via WhatsApp, whichever suits you best.",
      },
    ],
  },
];

export default function FaqsPage() {
  return (
    <>
      <Section tone="parchment" className="px-6 py-14">
        <div className="relative mx-auto max-w-4xl text-center">
          <FlyingBee className="bee-float absolute -top-4 left-2 w-14 sm:left-10" />
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-meadow-deep">
            Questions &amp; answers
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Frequently asked <span className="underline-sketch">questions</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            The things people ask us most often. Can&rsquo;t spot your question?
            There&rsquo;s a friendly human at the end of the contact page.
          </p>
        </div>
      </Section>
      <div className="edge-scallop bg-parchment" style={{ ["--scallop-color" as string]: "var(--color-cream)" }} />

      <Section tone="cream" className="px-6 py-12">
        <div className="mx-auto max-w-4xl space-y-12">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="mb-4 text-2xl font-semibold">{g.title}</h2>
              <FaqAccordion items={g.items} />
            </div>
          ))}
        </div>
      </Section>

      <FlightDivider />

      <Section tone="cream" className="px-6 pb-16 pt-4">
        <div className="border-sketch mx-auto grid max-w-4xl items-center gap-6 bg-butter-soft p-8 text-center sm:grid-cols-[auto_1fr] sm:text-left">
          <Mascot alt="" className="mx-auto h-32 w-auto" />
          <div>
            <h2 className="text-2xl font-semibold">Still scratching your head?</h2>
            <p className="mt-2 leading-relaxed text-charcoal-soft">
              No question is too small, especially when it comes to bees.
            </p>
            <ButtonLink href="/contact" variant="honey" className="mt-4">
              Ask us a question
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
