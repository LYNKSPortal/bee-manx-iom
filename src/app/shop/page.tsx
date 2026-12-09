import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "@/components/shop/ShopClient";
import { Section } from "@/components/ui/Section";
import { categories, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse beekeeping supplies from Bee Manx, hives, nucs, clothing, tools, honey jars and hive care on the Isle of Man.",
};

export default function ShopPage() {
  return (
    <>
      <Section tone="butter" className="px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-meadow-deep">
            The shop
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Have a <span className="underline-sketch">browse</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-soft">
            Our full range, straight from the shop shelves. To order, add items
            to your basket and{" "}
            <a href="/contact" className="font-semibold text-honey-deep underline underline-offset-4">
              get in touch
            </a>{" "}
           , we&rsquo;ll confirm availability and arrange collection or
            delivery.
          </p>
        </div>
      </Section>
      <div className="edge-scallop bg-butter" style={{ ["--scallop-color" as string]: "var(--color-cream)" }} />

      <Section tone="cream" className="px-6 py-12">
        <Suspense>
          <ShopClient products={products} categories={categories} />
        </Suspense>
      </Section>
    </>
  );
}
