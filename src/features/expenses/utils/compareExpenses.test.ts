import { mockExpenses } from "../data/mockExpenses";
import { compareExpenses } from "./compareExpenses";

describe("compareExpenses", () => {
  it("compares employee names case-insensitively", () => {
    const jane = mockExpenses.find((expense) => expense.employee_name === "Jane Doe")!;
    const steve = mockExpenses.find((expense) => expense.employee_name === "Steve Kam")!;

    expect(compareExpenses(jane, steve, "employee_name")).toBeLessThan(0);
    expect(compareExpenses(steve, jane, "employee_name")).toBeGreaterThan(0);
  });

  it("compares amounts numerically", () => {
    const cheaper = mockExpenses.find((expense) => expense.amount === 12.99)!;
    const dearer = mockExpenses.find((expense) => expense.amount === 42.99)!;

    expect(compareExpenses(cheaper, dearer, "amount")).toBeLessThan(0);
    expect(compareExpenses(dearer, cheaper, "amount")).toBeGreaterThan(0);
  });

  it("compares dates chronologically", () => {
    const earlier = mockExpenses.find((expense) => expense.id === 1)!;
    const later = mockExpenses.find((expense) => expense.id === 4)!;

    expect(compareExpenses(earlier, later, "date")).toBeLessThan(0);
    expect(compareExpenses(later, earlier, "date")).toBeGreaterThan(0);
  });
});
