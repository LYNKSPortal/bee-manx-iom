const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

/** Format pence → "£12.50". Null renders as a friendly placeholder. */
export function formatPrice(pence: number | null): string {
  if (pence === null) return "Price on enquiry";
  return gbp.format(pence / 100);
}
