export function formatPrice(price: number | null): string {
  if (typeof price !== "number" || !Number.isFinite(price)) return "Price unavailable";
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 2 }).format(price / 100);
}
