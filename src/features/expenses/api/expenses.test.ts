import { createPaginatedExpenses } from "../data/mockPaginatedExpenses";
import { mockExpenses } from "../data/mockExpenses";
import { approveExpense, fetchExpenses, rejectExpense } from "./expenses";

describe("expenses api", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("fetches expenses with default pagination and sort params", async () => {
    const payload = createPaginatedExpenses();
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => payload,
    } as Response);

    await expect(fetchExpenses()).resolves.toEqual(payload);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4001/api/expenses?page=1&pageSize=10&sortBy=date&sortDir=desc",
      { signal: undefined }
    );
  });

  it("includes status, search, pagination, and sort query params", async () => {
    const payload = createPaginatedExpenses();
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => payload,
    } as Response);
    const controller = new AbortController();

    await fetchExpenses(
      {
        status: "pending",
        search: "uber",
        page: 2,
        pageSize: 25,
        sortBy: "amount",
        sortDir: "asc",
      },
      controller.signal
    );

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4001/api/expenses?status=pending&search=uber&page=2&pageSize=25&sortBy=amount&sortDir=asc",
      { signal: controller.signal }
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

  it("throws when the expenses payload is invalid", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ data: "nope" }),
    } as Response);

    await expect(fetchExpenses()).rejects.toThrow("Invalid expenses response");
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
      { method: "PATCH", signal: undefined }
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
      { method: "PATCH", signal: undefined }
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

  it("throws when the approve payload is invalid", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ id: "bad" }),
    } as Response);

    await expect(approveExpense(1)).rejects.toThrow(
      "Invalid approve expense response"
    );
  });
});
