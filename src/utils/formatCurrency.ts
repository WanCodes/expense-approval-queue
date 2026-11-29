const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

/** Formats an amount stored in British pounds (GBP). */
export function formatCurrency(amount: number): string {
  return gbpFormatter.format(amount);
}
