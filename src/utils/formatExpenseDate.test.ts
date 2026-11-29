import { formatExpenseDateTime } from "./formatExpenseDate";

describe("formatExpenseDateTime", () => {
  it("formats ISO timestamps with date and time", () => {
    const formatted = formatExpenseDateTime("2026-01-20T09:15:00.000Z");
    expect(formatted).toMatch(/20\/01\/2026/);
    expect(formatted).toMatch(/\d{1,2}:\d{2}/);
  });

  it("returns the original value when the timestamp is invalid", () => {
    expect(formatExpenseDateTime("not-a-date")).toBe("not-a-date");
  });
});
