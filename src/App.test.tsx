import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { ExpenseQueue } from "./components/ExpenseQueue";
import { mockExpenses } from "./data/mockExpenses";

function renderApp(initialPath = "/") {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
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

beforeEach(() => {
  jest.spyOn(global, "fetch").mockResolvedValue({
    ok: true,
    json: async () => mockExpenses,
  } as Response);
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders expense approval queue", async () => {
  renderApp();
  expect(screen.getByText(/expense approval queue/i)).toBeInTheDocument();
  await waitFor(() => {
    expect(screen.getAllByText("Steve Kam").length).toBeGreaterThan(0);
  });
});

test("keeps status filter from query param", async () => {
  renderApp("/?status=pending");
  await waitFor(() => {
    expect(screen.getByLabelText(/status/i)).toHaveTextContent(/pending/i);
  });
});

test("keeps search from query param", async () => {
  renderApp("/?search=uber");
  await waitFor(() => {
    expect(screen.getByRole("textbox", { name: /search/i })).toHaveValue(
      "uber"
    );
  });
});
