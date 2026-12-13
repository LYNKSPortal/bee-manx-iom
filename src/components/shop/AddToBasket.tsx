"use client";

import { useState } from "react";
import { useBasket } from "@/lib/basket";
import { getProduct } from "@/lib/products";

export default function AddToBasket({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { add } = useBasket();
  const [added, setAdded] = useState(false);

  const handle = () => {
    add(slug);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  if (getProduct(slug)?.availability === "out-of-stock") {
    return (
      <button type="button" disabled className="rounded-[14px_4px_14px_4px] border-2 border-charcoal/25 bg-parchment px-6 py-3 font-semibold text-charcoal-soft disabled:cursor-not-allowed">
        Out of stock
      </button>
    );
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handle}
        className="rounded-[12px_4px_12px_4px] border-2 border-charcoal bg-butter px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-honey"
      >
        {added ? "Added ✓" : "Add"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handle}
      className="inline-flex items-center justify-center gap-2 rounded-[14px_4px_14px_4px] border-2 border-charcoal bg-honey px-6 py-3 text-base font-semibold text-charcoal shadow-[var(--shadow-soft)] transition-colors hover:bg-butter"
    >
      {added ? "Added to your basket ✓" : "Add to basket"}
    </button>
  );
}
