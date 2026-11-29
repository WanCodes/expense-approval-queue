import { mockExpenses } from "../data/mockExpenses";
import { sortExpenses } from "./sortExpenses";

describe("sortExpenses", () => {
  it("sorts by employee name ascending", () => {
    const sorted = sortExpenses(mockExpenses, "employee_name", "asc");
    expect(sorted.map((expense) => expense.employee_name)).toEqual([
      "Jane Doe",
      "Jim Beam",
      "John Smith",
      "Steve Kam",
    ]);
  });

  it("sorts by amount descending", () => {
    const sorted = sortExpenses(mockExpenses, "amount", "desc");
    expect(sorted.map((expense) => expense.amount)).toEqual([
      42.99, 32.99, 22.99, 12.99,
    ]);
  });

  it("sorts by date ascending", () => {
    const sorted = sortExpenses(mockExpenses, "date", "asc");
    expect(sorted.map((expense) => expense.id)).toEqual([1, 2, 3, 4]);
  });

  it("does not mutate the original array", () => {
    const original = [...mockExpenses];
    sortExpenses(mockExpenses, "merchant", "asc");
    expect(mockExpenses).toEqual(original);
  });
});
