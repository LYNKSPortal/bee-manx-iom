import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { getCategory, variantsOf } from "@/lib/products";

/** Display label: the store sub-category, falling back to the department name. */
function categoryLabel(product: Product) {
  return product.category || getCategory(product.department)?.name || "";
}
import ProductImage from "./ProductImage";


const availabilityLabel: Record<Product["availability"], string> = {
  "in-stock": "In stock",
  "out-of-stock": "Out of stock",
  "to-order": "Available to order",
  enquire: "Ask us about this",
};

export default function ProductCard({ product }: { product: Product }) {
  const category = categoryLabel(product);
  const variants = variantsOf(product);
  const optionCount = variants.length;
  const prices = variants
    .map((v) => v.pricePence)
    .filter((p): p is number => p !== null);
  const min = prices.length ? Math.min(...prices) : null;
  const max = prices.length ? Math.max(...prices) : null;
  return (
    <article className="card-lift group flex flex-col overflow-hidden rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-cream shadow-[var(--shadow-soft)]">
      <Link href={`/shop/${product.slug}`} className="block">
        <ProductImage
          image={product.image}
          photo={product.photo}
          alt={product.name}
          className="aspect-square border-b border-charcoal/10"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-5">
        {category && (
          <p className="hidden text-[10px] font-bold uppercase tracking-[0.12em] text-meadow sm:block sm:text-xs sm:tracking-[0.14em]">
            {category}
          </p>
        )}
        <h3 className="text-base font-semibold leading-snug sm:text-xl">
          <Link href={`/shop/${product.slug}`} className="transition-colors hover:text-honey-deep">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-charcoal-soft sm:text-sm">
          {product.description}
        </p>
        <div className="mt-auto pt-2 sm:pt-3">
          <p className="text-base font-bold sm:text-lg">
            {optionCount > 1 && min !== null && max !== null && min !== max
              ? `${formatPrice(min)} – ${formatPrice(max)}`
              : formatPrice(product.pricePence)}
          </p>
          <p className="text-[10px] font-semibold text-charcoal-soft sm:text-xs">
            {availabilityLabel[variants.some((p) => p.availability === "in-stock") ? "in-stock" : product.availability]}
            {optionCount > 1 && ` · ${optionCount} options`}
          </p>
          <Link
            href={`/shop/${product.slug}`}
            className="mt-2.5 block rounded-[12px_4px_12px_4px] border-2 border-charcoal bg-butter px-3 py-2 text-center text-xs font-bold transition-colors hover:bg-honey sm:mt-3 sm:py-2.5 sm:text-sm"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
