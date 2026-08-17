export function formatPrice(price: number | null, isFree: boolean) {
  if (isFree) return "FREE";
  if (price == null) return "—";
  return `₱${price.toLocaleString("en-PH")}`;
}
