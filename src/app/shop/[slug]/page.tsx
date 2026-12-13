import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getProduct, products, variantsOf, variantKey, variantLabel } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import ProductImage from "@/components/shop/ProductImage";
import AddToBasket from "@/components/shop/AddToBasket";
import ProductCard from "@/components/shop/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.department);

  // related products: same store sub-category, excluding this product's variants
  const related = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        variantKey(p.name) !== variantKey(product.name) &&
        (p.category === product.category ||
          (!product.category && p.department === product.department))
    )
    .slice(0, 4);

  return (
    <Section tone="cream" className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-charcoal-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/shop" className="underline underline-offset-4 hover:text-charcoal">Shop</Link></li>
            <li aria-hidden>/</li>
            {category && (
              <>
                <li>
                  <Link href={`/shop?category=${category.slug}`} className="underline underline-offset-4 hover:text-charcoal">
                    {category.name}
                  </Link>
                </li>
                <li aria-hidden>/</li>
              </>
            )}
            <li aria-current="page" className="font-semibold text-charcoal">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 md:grid-cols-2">
          <ProductImage
            image={product.image}
            photo={product.photo}
            alt={product.name}
            className="border-sketch aspect-square shadow-[var(--shadow-soft)]"
          />
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-meadow">
              {product.category || category?.name}
            </p>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-bold text-charcoal">
              {formatPrice(product.pricePence)}
            </p>
            <p className="mt-2 text-sm font-semibold text-charcoal-soft">
              {product.availability === "out-of-stock"
                ? "Out of stock"
                : product.availability === "in-stock"
                  ? "In stock"
                  : product.availability === "to-order" ? "Available to order" : "Ask us about this"}
            </p>
            {variantsOf(product).length > 1 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-meadow">
                  Options
                </p>
                <ul className="flex flex-wrap gap-2">
                  {variantsOf(product).map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={`/shop/${v.slug}`}
                        aria-current={v.slug === product.slug ? "true" : undefined}
                        className={`inline-block rounded-[12px_4px_12px_4px] border-2 px-4 py-2 font-semibold transition-colors ${
                          v.slug === product.slug
                            ? "border-charcoal bg-charcoal text-cream"
                            : "border-charcoal/25 bg-cream text-charcoal hover:border-charcoal hover:bg-butter-soft"
                        }`}
                      >
                        {v.variantName ?? variantLabel(v.name)}
                        <span className="ml-2 text-sm font-normal opacity-70">
                          {formatPrice(v.pricePence)}
                          {v.availability === "out-of-stock" && " · Out of stock"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.options?.map((opt) => (
              <div key={opt.label} className="mt-4">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-meadow">
                  {opt.label}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {opt.values.map((v) => (
                    <li
                      key={v}
                      className="rounded-[12px_4px_12px_4px] border-2 border-charcoal/25 bg-cream px-4 py-2 font-semibold text-charcoal"
                    >
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {product.options && (
              <p className="mt-2 text-sm italic text-charcoal-soft">
                Let us know which option you&rsquo;d like when you order.
              </p>
            )}

            <p className="mt-5 leading-relaxed text-charcoal-soft">
              {product.description ||
                "Full details coming soon, get in touch if you'd like to know more about this one."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <AddToBasket slug={product.slug} />
              <ButtonLink href="/contact" variant="ghost" className="px-0">
                Ask about this product →
              </ButtonLink>
            </div>

            <div className="mt-8 rounded-[var(--radius-card)] border-2 border-charcoal/15 bg-parchment p-4 text-sm leading-relaxed text-charcoal-soft">
              <strong>Please note:</strong> online checkout
              isn&rsquo;t available just yet, get in touch to confirm
              availability and arrange collection or delivery.
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
              You might also like
            </h2>
            <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
