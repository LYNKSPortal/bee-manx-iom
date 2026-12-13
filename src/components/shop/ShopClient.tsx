"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product, Category, Department } from "@/lib/products";
import { variantKey } from "@/lib/products";
import ProductCard from "./ProductCard";
import Mascot from "@/components/Mascot";

const priceBands = [
  { label: "Under £10", test: (p: number) => p < 1000 },
  { label: "£10 – £25", test: (p: number) => p >= 1000 && p < 2500 },
  { label: "£25 – £50", test: (p: number) => p >= 2500 && p < 5000 },
  { label: "£50 – £100", test: (p: number) => p >= 5000 && p < 10000 },
  { label: "Over £100", test: (p: number) => p >= 10000 },
];

const inputCls =
  "w-full rounded-[14px_4px_14px_4px] border-2 border-charcoal/25 bg-cream px-4 py-2.5 text-base placeholder:text-charcoal-soft/60 focus:border-charcoal";

export default function ShopClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const params = useSearchParams();
  const initial = (params.get("category") ?? "all") as Department | "all";
  const [department, setDepartment] = useState<Department | "all">(initial);
  const [subcats, setSubcats] = useState<string[]>([]);
  const [bands, setBands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  // sub-categories available within the chosen department
  const availableSubcats = useMemo(
    () =>
      [...new Set(
        products
          .filter((p) => department === "all" || p.department === department)
          .map((p) => p.category)
          .filter(Boolean)
      )].sort(),
    [products, department]
  );

  const visible = useMemo(() => {
    const seen = new Set<string>();
    return products
      .filter(
        (p) =>
          (department === "all" || p.department === department) &&
          (subcats.length === 0 || subcats.includes(p.category)) &&
          (bands.length === 0 ||
            (p.pricePence !== null &&
              bands.some((b) => priceBands.find((x) => x.label === b)?.test(p.pricePence!)))) &&
          (!inStockOnly || p.availability === "in-stock") &&
          (query.trim() === "" ||
            `${p.name} ${p.description} ${p.category}`
              .toLowerCase()
              .includes(query.trim().toLowerCase()))
      )
      .sort((a, b) =>
        Number(b.availability === "in-stock") - Number(a.availability === "in-stock")
      )
      // collapse size variants into a single card per group
      .filter((p) => {
        const k = p.variantGroup ?? variantKey(p.name);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
  }, [products, department, subcats, bands, inStockOnly, query]);

  // reset to page 1 whenever the result set changes (render-time adjust)
  const filterKey = `${department}|${subcats.join(",")}|${bands.join(",")}|${inStockOnly}|${query}`;
  const [lastFilterKey, setLastFilterKey] = useState(filterKey);
  if (lastFilterKey !== filterKey) {
    setLastFilterKey(filterKey);
    setPage(1);
  }

  const PER_PAGE = 12;
  const pageCount = Math.ceil(visible.length / PER_PAGE);
  const pageItems = visible.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const filterBody = (
    <>
      {/* search */}
      <div>
        <label htmlFor="shop-search" className="mb-2 block font-display text-lg font-semibold">
          Search
        </label>
        <input
          id="shop-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the shelves…"
          className={inputCls}
        />
      </div>

      {/* departments */}
      <fieldset>
        <legend className="mb-2 font-display text-lg font-semibold">Category</legend>
        <ul className="space-y-1">
          {[{ slug: "all" as const, name: "Everything" }, ...categories].map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                aria-pressed={department === c.slug}
                onClick={() => {
                  setDepartment(c.slug);
                  setSubcats([]);
                }}
                className={`w-full rounded-lg px-3 py-2 text-left text-[15px] font-semibold transition-colors ${
                  department === c.slug
                    ? "bg-charcoal text-cream"
                    : "text-charcoal hover:bg-butter-soft"
                }`}
              >
                {c.name}
                <span className="float-right text-sm font-normal opacity-60">
                  {c.slug === "all"
                    ? products.length
                    : products.filter((p) => p.department === c.slug).length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* sub-categories */}
      {availableSubcats.length > 1 && (
        <fieldset>
          <legend className="mb-2 font-display text-lg font-semibold">Type</legend>
          <ul className="space-y-1.5">
            {availableSubcats.map((s) => (
              <li key={s}>
                <label className="flex cursor-pointer items-center gap-2.5 text-[15px]">
                  <input
                    type="checkbox"
                    checked={subcats.includes(s)}
                    onChange={() => toggle(subcats, setSubcats, s)}
                    className="h-4 w-4 rounded accent-[var(--color-meadow)]"
                  />
                  {s}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      {/* price */}
      <fieldset>
        <legend className="mb-2 font-display text-lg font-semibold">Price</legend>
        <ul className="space-y-1.5">
          {priceBands.map((b) => (
            <li key={b.label}>
              <label className="flex cursor-pointer items-center gap-2.5 text-[15px]">
                <input
                  type="checkbox"
                  checked={bands.includes(b.label)}
                  onChange={() => toggle(bands, setBands, b.label)}
                  className="h-4 w-4 rounded accent-[var(--color-meadow)]"
                />
                {b.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* availability */}
      <fieldset>
        <legend className="mb-2 font-display text-lg font-semibold">Availability</legend>
        <label className="flex cursor-pointer items-center gap-2.5 text-[15px]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-[var(--color-meadow)]"
          />
          In stock only
        </label>
      </fieldset>

      <button
        type="button"
        onClick={() => {
          setDepartment("all");
          setSubcats([]);
          setBands([]);
          setInStockOnly(false);
          setQuery("");
        }}
        className="text-sm font-semibold text-honey-deep underline underline-offset-4"
      >
        Clear all filters
      </button>
    </>
  );

  return (
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_1fr]">
      {/* mobile filter toggle */}
      <button
        type="button"
        aria-expanded={filtersOpen}
        onClick={() => setFiltersOpen(!filtersOpen)}
        className="flex items-center justify-center gap-2 rounded-[14px_4px_14px_4px] border-2 border-charcoal bg-butter px-4 py-3 font-semibold lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
        Filters
      </button>

      {/* sidebar */}
      <aside
        className={`${filtersOpen ? "block" : "hidden"} space-y-7 lg:block lg:self-start`}
        aria-label="Product filters"
      >
        {filterBody}
      </aside>

      {/* results */}
      <div>
        <p className="mb-4 text-sm font-semibold text-charcoal-soft" aria-live="polite">
          {visible.length} {visible.length === 1 ? "item" : "items"}
        </p>
        {visible.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-5 xl:grid-cols-3">
              {pageItems.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
            {pageCount > 1 && (
              <nav
                className="mt-8 flex flex-wrap items-center justify-center gap-2"
                aria-label="Shop pages"
              >
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-[12px_4px_12px_4px] border-2 border-charcoal/25 px-4 py-2 text-sm font-semibold transition-colors enabled:hover:border-charcoal disabled:opacity-40"
                >
                  ← Prev
                </button>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-current={n === page ? "page" : undefined}
                    onClick={() => setPage(n)}
                    className={`rounded-[12px_4px_12px_4px] border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                      n === page
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-charcoal/25 hover:border-charcoal"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  disabled={page === pageCount}
                  className="rounded-[12px_4px_12px_4px] border-2 border-charcoal/25 px-4 py-2 text-sm font-semibold transition-colors enabled:hover:border-charcoal disabled:opacity-40"
                >
                  Next →
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center py-10 text-center">
            <Mascot alt="" className="h-32 w-auto" />
            <p className="mt-4 font-display text-xl font-semibold">
              Nothing on that shelf just yet
            </p>
            <p className="mt-2 text-charcoal-soft">
              Try loosening a filter or two, or ask us, we might have it out back.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
