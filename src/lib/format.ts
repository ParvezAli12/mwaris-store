// Deterministic formatting (same output on server and browser)
export function formatPrice(amount: number): string {
  return "Rs " + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
