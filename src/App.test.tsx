import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { ExpenseQueue } from "./features/expenses";
import { mockExpenses } from "./features/expenses/data/mockExpenses";
import { createPaginatedExpenses } from "./features/expenses/data/mockPaginatedExpenses";
import { createExpenseApiMock } from "./test/createExpenseApiMock";
import { formatCurrency } from "./features/expenses/utils/formatCurrency";
import { formatExpenseDateTime } from "./features/expenses/utils/formatExpenseDate";

function renderApp(initialPath = "/") {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

  const router = createMemoryRouter(
    [
      {
        path: "/",
        element: <ExpenseQueue />,
      },
    ],
    { initialEntries: [initialPath] }
  );

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

async function findExpenseRow(employeeName: string) {
  const table = await screen.findByRole("table", {
    name: /expense approval table/i,
  });
  const row = within(table)
    .getAllByRole("row")
    .find((candidate) => within(candidate).queryByText(employeeName));

  if (!row) {
    throw new Error(`Could not find row for ${employeeName}`);
  }

  return row;
}

beforeEach(() => {
  createExpenseApiMock(mockExpenses);
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders expense details in the table", async () => {
  renderApp();

  const steveRow = await findExpenseRow("Steve Kam");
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
});

test("filters the visible expenses when status changes", async () => {
  renderApp();

  await screen.findByText("Steve Kam");
  expect(screen.getByText("Jane Doe")).toBeInTheDocument();

  const statusFilter = screen.getByRole("combobox", { name: /^status$/i });
  await userEvent.click(statusFilter);
  await userEvent.click(await screen.findByRole("option", { name: /pending/i }));

  expect(
    await screen.findByRole("combobox", { name: /^status$/i })
  ).toHaveTextContent(/pending/i);
  expect(await screen.findByText("John Smith")).toBeInTheDocument();
  expect(screen.getByText("Steve Kam")).toBeInTheDocument();
  expect(screen.queryByText("Jane Doe")).not.toBeInTheDocument();
  expect(screen.queryByText("Jim Beam")).not.toBeInTheDocument();
});

test("filters the visible expenses when searching", async () => {
  renderApp();

  await screen.findByText("Steve Kam");

  await userEvent.type(
    screen.getByRole("textbox", { name: /search/i }),
    "uber"
  );

  await waitFor(() => {
    // header + one filtered result row
    expect(screen.getAllByRole("row")).toHaveLength(2);
  });
  expect(screen.getByText("John Smith")).toBeInTheDocument();
  expect(screen.getByText("Uber")).toBeInTheDocument();
  expect(screen.queryByText("Steve Kam")).not.toBeInTheDocument();
  expect(screen.queryByText("Jane Doe")).not.toBeInTheDocument();
});

test("clamps an out-of-range page back to the last available page", async () => {
  renderApp("/?page=5");

  expect(await screen.findByText("Steve Kam")).toBeInTheDocument();
  expect(screen.getByText("Jane Doe")).toBeInTheDocument();
  expect(screen.queryByText(/no expenses match this filter/i)).not.toBeInTheDocument();
  expect(screen.getByText(/1–4 of 4/i)).toBeInTheDocument();
});

test("shows the next page of expenses in the table", async () => {
  const manyExpenses = Array.from({ length: 12 }, (_, index) => ({
    ...mockExpenses[index % mockExpenses.length],
    id: index + 1,
    employee_name: `Employee ${index + 1}`,
    date: `2026-02-${String(12 - index).padStart(2, "0")}T10:00:00.000Z`,
  }));

  jest.restoreAllMocks();
  createExpenseApiMock(manyExpenses);
  renderApp();

  expect(await screen.findByText("Employee 1")).toBeInTheDocument();
  expect(screen.getByText("Employee 10")).toBeInTheDocument();
  expect(screen.queryByText("Employee 11")).not.toBeInTheDocument();
  expect(screen.getByText(/1–10 of 12/i)).toBeInTheDocument();

  await userEvent.click(screen.getByLabelText(/go to next page/i));

  expect(await screen.findByText("Employee 11")).toBeInTheDocument();
  expect(screen.getByText("Employee 12")).toBeInTheDocument();
  expect(screen.queryByText("Employee 1")).not.toBeInTheDocument();
  expect(screen.getByText(/11–12 of 12/i)).toBeInTheDocument();
});

test("reorders visible rows when sorting by amount", async () => {
  renderApp();

  await screen.findByText("Steve Kam");

  await userEvent.click(screen.getByRole("button", { name: /amount/i }));

  await waitFor(() => {
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Jim Beam");
  });

  const rows = screen.getAllByRole("row").slice(1);
  expect(rows[0]).toHaveTextContent(formatCurrency(42.99));
  expect(rows[3]).toHaveTextContent("Steve Kam");
  expect(rows[3]).toHaveTextContent(formatCurrency(12.99));
});

test("updates the row status in the UI after approving", async () => {
  renderApp();

  const steveRow = await findExpenseRow("Steve Kam");
  expect(
    within(steveRow).getByLabelText("Status: Pending")
  ).toBeInTheDocument();

  await userEvent.click(
    within(steveRow).getByRole("button", {
      name: /approve expense for steve kam/i,
    })
  );

  expect(
    await screen.findByLabelText("Status: Approved")
  ).toBeInTheDocument();

  const updatedRow = await findExpenseRow("Steve Kam");
  expect(
    within(updatedRow).queryByRole("button", {
      name: /approve expense for steve kam/i,
    })
  ).not.toBeInTheDocument();
  expect(
    within(updatedRow).queryByRole("button", {
      name: /reject expense for steve kam/i,
    })
  ).not.toBeInTheDocument();
});

test("shows an error boundary when the list fails to load", async () => {
  jest.spyOn(global, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));

  renderApp();

  expect(
    await screen.findByText(/something went wrong/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/failed to fetch/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /try again/i })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("table", { name: /expense approval table/i })
  ).not.toBeInTheDocument();
});

test("keeps the table and shows a toast when approve fails", async () => {
  jest.spyOn(global, "fetch").mockImplementation(async (input, init) => {
    const url = String(input);
    const method = init?.method ?? "GET";

    if (method === "PATCH" && url.includes("/approve")) {
      throw new TypeError("Failed to fetch");
    }

    return {
      ok: true,
      json: async () => createPaginatedExpenses(mockExpenses),
    } as Response;
  });

  renderApp();

  const steveRow = await findExpenseRow("Steve Kam");
  await userEvent.click(
    within(steveRow).getByRole("button", {
      name: /approve expense for steve kam/i,
    })
  );

  expect(await screen.findByRole("alert")).toHaveTextContent(
    /something went wrong/i
  );
  expect(
    screen.getByRole("table", { name: /expense approval table/i })
  ).toBeInTheDocument();
  expect(screen.getByText("Steve Kam")).toBeInTheDocument();
  expect(
    within(steveRow).getByLabelText("Status: Pending")
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /approve expense for steve kam/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /reject expense for steve kam/i })
  ).toBeInTheDocument();
});
