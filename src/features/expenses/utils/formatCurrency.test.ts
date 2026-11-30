import { formatCurrency } from "./formatCurrency";

describe("formatCurrency", () => {
  it("formats amounts as British pounds", () => {
    expect(formatCurrency(12.9)).toBe("£12.90");
    expect(formatCurrency(12)).toBe("£12.00");
  });
});
