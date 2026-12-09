"use client";

import Link from "next/link";
import { useBasket } from "@/lib/basket";
import { getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/format";

export default function BasketLink() {
  const { lines, count } = useBasket();
  const total = lines.reduce(
    (sum, l) => sum + (getProduct(l.slug)?.pricePence ?? 0) * l.qty,
    0
  );
  return (
    <Link
      href="/basket"
      aria-label={`Shopping basket, ${count} item${count === 1 ? "" : "s"}, total ${formatPrice(total)}`}
      className="inline-flex items-center gap-2.5 rounded-[14px_4px_14px_4px] border-2 border-charcoal bg-cream px-4 py-2 text-charcoal transition-colors hover:bg-butter-soft"
    >
      <span className="text-[15px] font-bold">{formatPrice(total)}</span>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 9h16l-1.4 10.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8Z" />
        <path d="M8 9V7a4 4 0 0 1 8 0v2" />
      </svg>
      {count > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-manx px-1 text-[11px] font-bold text-cream">
          {count}
        </span>
      )}
    </Link>
  );
}
