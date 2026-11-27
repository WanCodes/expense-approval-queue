import { mockExpenses } from "../data/mockExpenses";
import { areExpensesEqual } from "./areExpensesEqual";

describe("areExpensesEqual", () => {
  it("returns true for the same array reference", () => {
    expect(areExpensesEqual(mockExpenses, mockExpenses)).toBe(true);
  });

  it("returns false when lengths differ", () => {
    expect(areExpensesEqual(mockExpenses, mockExpenses.slice(0, 1))).toBe(false);
  });

  it("returns true for equal expense content", () => {
    const copy = mockExpenses.map((expense) => ({ ...expense }));
    expect(areExpensesEqual(mockExpenses, copy)).toBe(true);
  });

  it("returns false when a field differs", () => {
    const changed = mockExpenses.map((expense, index) =>
      index === 0 ? { ...expense, amount: 99.99 } : expense
    );
    expect(areExpensesEqual(mockExpenses, changed)).toBe(false);
  });
});
