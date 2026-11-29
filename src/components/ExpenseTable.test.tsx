import { useMediaQuery } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockExpenses } from "../data/mockExpenses";
import { ExpenseTable } from "./ExpenseTable";

jest.mock("@mui/material", () => {
  const actual = jest.requireActual("@mui/material");
  return {
    ...actual,
    useMediaQuery: jest.fn(),
  };
});

const mockedUseMediaQuery = useMediaQuery as jest.MockedFunction<
  typeof useMediaQuery
>;

function renderTable(expenses = mockExpenses, isMobile = false) {
  mockedUseMediaQuery.mockReturnValue(isMobile);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ExpenseTable expenses={expenses} />
    </QueryClientProvider>
  );
}

describe("ExpenseTable", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("shows an empty state when there are no expenses", () => {
    renderTable([]);
    expect(
      screen.getByText(/no expenses match this filter/i)
    ).toBeInTheDocument();
  });

  it("renders the desktop table", () => {
    renderTable(mockExpenses, false);
    expect(
      screen.getByRole("table", { name: /expense approval table/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: /employee/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Steve Kam")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /approve expense for steve kam/i })
    ).toBeInTheDocument();
  });

  it("sorts by employee name when the header is clicked", async () => {
    renderTable(mockExpenses, false);

    await userEvent.click(screen.getByRole("button", { name: /employee/i }));

    const rows = screen.getAllByRole("row").slice(1);
    expect(rows[0]).toHaveTextContent("Jane Doe");
    expect(rows[1]).toHaveTextContent("Jim Beam");
    expect(rows[2]).toHaveTextContent("John Smith");
    expect(rows[3]).toHaveTextContent("Steve Kam");
  });

  it("does not make the actions header sortable", () => {
    renderTable(mockExpenses, false);

    expect(
      screen.queryByRole("button", { name: /^actions$/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: /actions/i })
    ).toBeInTheDocument();
  });

  it("renders the mobile list layout", () => {
    renderTable(mockExpenses, true);
    expect(screen.queryByRole("columnheader")).not.toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: /expense list/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Steve Kam")).toBeInTheDocument();
    expect(screen.getByText(/starbucks/i)).toBeInTheDocument();
  });

  it("rejects a pending expense", async () => {
    const fetchMock = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ ...mockExpenses[0], status: "rejected" }),
    } as Response);

    renderTable(mockExpenses, false);

    await userEvent.click(
      screen.getByRole("button", { name: /reject expense for steve kam/i })
    );

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/expenses\/\d+\/reject$/),
      expect.objectContaining({ method: "PATCH" })
    );

    fetchMock.mockRestore();
  });

  it("shows an inline error and keeps approve/reject when reject fails", async () => {
    const fetchMock = jest
      .spyOn(global, "fetch")
      .mockRejectedValue(new TypeError("Failed to fetch"));

    renderTable(mockExpenses, false);

    await userEvent.click(
      screen.getByRole("button", { name: /reject expense for steve kam/i })
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /something went wrong/i
    );
    expect(
      screen.getByRole("button", { name: /approve expense for steve kam/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /reject expense for steve kam/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("table", { name: /expense approval table/i })
    ).toBeInTheDocument();

    fetchMock.mockRestore();
  });
});
