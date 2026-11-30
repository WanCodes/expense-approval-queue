import { useMediaQuery } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockExpenses } from "../../data/mockExpenses";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatExpenseDateTime } from "../../utils/formatExpenseDate";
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

function renderTable(
  expenses = mockExpenses,
  isMobile = false,
  onSortChange = jest.fn(),
  showActions = true
) {
  mockedUseMediaQuery.mockReturnValue(isMobile);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return {
    onSortChange,
    ...render(
      <QueryClientProvider client={queryClient}>
        <ExpenseTable
          expenses={expenses}
          showActions={showActions}
          sortBy="date"
          sortDir="desc"
          onSortChange={onSortChange}
        />
      </QueryClientProvider>
    ),
  };
}

function getExpenseRow(employeeName: string) {
  const table = screen.getByRole("table", { name: /expense approval table/i });
  const row = within(table)
    .getAllByRole("row")
    .find((candidate) => within(candidate).queryByText(employeeName));

  if (!row) {
    throw new Error(`Could not find row for ${employeeName}`);
  }

  return row;
}

describe("ExpenseTable", () => {
  afterEach(() => {
    mockedUseMediaQuery.mockReset();
    mockedUseMediaQuery.mockReturnValue(false);
  });

  it("shows an empty state when there are no expenses", () => {
    renderTable([]);
    expect(
      screen.getByText(/no expenses match this filter/i)
    ).toBeInTheDocument();
  });

  it("renders expense fields in the desktop table", () => {
    renderTable(mockExpenses, false);

    const steveRow = getExpenseRow("Steve Kam");
    expect(within(steveRow).getByText(formatCurrency(12.99))).toBeInTheDocument();
    expect(within(steveRow).getByText("Starbucks")).toBeInTheDocument();
    expect(within(steveRow).getByText("Meals")).toBeInTheDocument();
    expect(
      within(steveRow).getByLabelText("Status: Pending")
    ).toBeInTheDocument();
    expect(
      within(steveRow).getByText(formatExpenseDateTime(mockExpenses[0].date))
    ).toBeInTheDocument();
    expect(
      within(steveRow).getByRole("button", {
        name: /approve expense for steve kam/i,
      })
    ).toBeInTheDocument();
    expect(
      within(getExpenseRow("Jane Doe")).queryByRole("button", {
        name: /approve expense/i,
      })
    ).toBeNull();
  });

  it("shows a sort control for data columns but not actions", async () => {
    const { onSortChange } = renderTable(mockExpenses, false);

    expect(
      screen.getByRole("columnheader", { name: /actions/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /^actions$/i })
    ).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /employee/i }));
    expect(onSortChange).toHaveBeenCalledWith("employee_name", "asc");
  });

  it("hides the actions column when showActions is false", () => {
    renderTable(mockExpenses, false, jest.fn(), false);

    expect(
      screen.queryByRole("columnheader", { name: /actions/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /approve expense/i })
    ).not.toBeInTheDocument();
  });

  it("renders expense details in the mobile list layout", () => {
    renderTable(mockExpenses, true);

    expect(screen.queryByRole("columnheader")).not.toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: /expense list/i })
    ).toBeInTheDocument();

    const steveItem = screen.getByRole("listitem", { name: /steve kam/i });
    expect(within(steveItem).getByText("Steve Kam")).toBeInTheDocument();
    expect(within(steveItem).getByText(/starbucks/i)).toBeInTheDocument();
    expect(
      within(steveItem).getByText(formatCurrency(12.99))
    ).toBeInTheDocument();
    expect(
      within(steveItem).getByLabelText("Status: Pending")
    ).toBeInTheDocument();
  });

  it("shows a saving state while reject is in progress", async () => {
    let resolveReject!: (value: Response) => void;
    jest.spyOn(global, "fetch").mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveReject = resolve;
        })
    );

    renderTable(mockExpenses, false);

    await userEvent.click(
      screen.getByRole("button", { name: /reject expense for steve kam/i })
    );

    expect(
      await screen.findByLabelText(/saving decision for steve kam/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/saving…/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /reject expense for steve kam/i })
    ).not.toBeInTheDocument();

    resolveReject({
      ok: true,
      json: async () => ({ ...mockExpenses[0], status: "rejected" }),
    } as Response);

    await waitFor(() => {
      expect(screen.queryByText(/saving…/i)).not.toBeInTheDocument();
    });
  });

  it("shows an error toast and keeps approve/reject when reject fails", async () => {
    jest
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
    expect(getExpenseRow("Steve Kam")).toBeInTheDocument();
    expect(
      within(getExpenseRow("Steve Kam")).getByLabelText("Status: Pending")
    ).toBeInTheDocument();
  });
});
