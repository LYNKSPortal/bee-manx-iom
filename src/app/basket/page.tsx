"use client";

import Link from "next/link";
import { useBasket } from "@/lib/basket";
import { getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import ProductImage from "@/components/shop/ProductImage";
import { ButtonLink } from "@/components/ui/Button";
import Mascot from "@/components/Mascot";
import FlyingBee from "@/components/FlyingBee";

export default function BasketPage() {
  const { lines, setQty, remove, clear } = useBasket();
  const items = lines
    .map((l) => ({ line: l, product: getProduct(l.slug) }))
    .filter((x) => x.product);

  const total = items.reduce(
    (sum, x) => sum + (x.product!.pricePence ?? 0) * x.line.qty,
    0
  );

  return (
    <section className="bg-cream px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold">Your basket</h1>

        {items.length === 0 ? (
          <div className="mt-10 flex flex-col items-center text-center">
            <div className="relative">
              <Mascot alt="" className="h-44 w-auto" />
              <FlyingBee className="bee-float absolute -right-10 top-2 w-14" />
            </div>
            <p className="mt-4 text-2xl font-semibold">
              Nothing in the basket yet
            </p>
            <p className="mt-2 max-w-sm leading-relaxed text-charcoal-soft">
              The shelves are full of good things, go and have a little browse.
            </p>
            <ButtonLink href="/shop" variant="honey" className="mt-6">
              Explore the shop
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="mt-8 space-y-4">
              {items.map(({ line, product }) => (
                <li
                  key={line.slug}
                  className="flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-butter-soft p-4"
                >
                  <ProductImage image={product!.image} photo={product!.photo} alt={product!.name} className="h-20 w-24 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${product!.slug}`}
                      className="text-lg font-semibold hover:text-honey-deep"
                    >
                      {product!.name}
                    </Link>
                    <p className="text-sm text-charcoal-soft">{formatPrice(product!.pricePence)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor={`qty-${line.slug}`} className="sr-only">
                      Quantity of {product!.name}
                    </label>
                    <input
                      id={`qty-${line.slug}`}
                      type="number"
                      min={0}
                      value={line.qty}
                      onChange={(e) => setQty(line.slug, Number(e.target.value))}
                      className="w-16 rounded-md border-2 border-charcoal/25 bg-cream px-2 py-1.5 text-center"
                    />
                    <button
                      type="button"
                      onClick={() => remove(line.slug)}
                      className="rounded-md px-2 py-1 text-sm font-semibold text-manx underline-offset-4 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-parchment p-6">
              <div className="flex items-center justify-between text-xl font-bold">
                <span>Estimated total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                Online checkout isn&rsquo;t available just yet, no payment will
                be taken here. When you&rsquo;re ready, get in touch and
                we&rsquo;ll confirm prices, availability and collection or
                delivery.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="honey">
                  Enquire about your basket
                </ButtonLink>
                <button
                  type="button"
                  onClick={clear}
                  className="px-4 py-2 text-sm font-semibold text-charcoal-soft underline underline-offset-4 hover:text-charcoal"
                >
                  Empty basket
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
