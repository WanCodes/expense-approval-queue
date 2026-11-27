import { mockExpenses } from "../data/mockExpenses";
import { approveExpense, fetchExpenses, rejectExpense } from "./expenses";

describe("expenses api", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("fetches all expenses without query params", async () => {
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => mockExpenses,
    } as Response);

    await expect(fetchExpenses()).resolves.toEqual(mockExpenses);
    expect(fetchMock).toHaveBeenCalledWith("http://localhost:4001/api/expenses");
  });

  it("includes status and search query params", async () => {
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => mockExpenses,
    } as Response);

    await fetchExpenses("pending", "uber");

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4001/api/expenses?status=pending&search=uber"
    );
  });

  it("throws when fetch expenses fails", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchExpenses()).rejects.toThrow(
      "Failed to fetch expenses (500)"
    );
  });

  it("approves an expense", async () => {
    const approved = { ...mockExpenses[0], status: "approved" as const };
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => approved,
    } as Response);

    await expect(approveExpense(1)).resolves.toEqual(approved);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4001/api/expenses/1/approve",
      { method: "PATCH" }
    );
  });

  it("rejects an expense", async () => {
    const rejected = { ...mockExpenses[1], status: "rejected" as const };
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => rejected,
    } as Response);

    await expect(rejectExpense(2)).resolves.toEqual(rejected);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4001/api/expenses/2/reject",
      { method: "PATCH" }
    );
  });

  it("throws when approve fails", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    await expect(approveExpense(99)).rejects.toThrow(
      "Failed to approve expense (404)"
    );
  });

  it("throws when reject fails", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    await expect(rejectExpense(99)).rejects.toThrow(
      "Failed to reject expense (404)"
    );
  });
});
