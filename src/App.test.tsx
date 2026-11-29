import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { ExpenseQueue } from "./components/ExpenseQueue";
import { mockExpenses } from "./data/mockExpenses";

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

beforeEach(() => {
  jest.spyOn(global, "fetch").mockImplementation(async (input, init) => {
    const url = String(input);
    const method = init?.method ?? "GET";

    if (method === "PATCH" && url.includes("/approve")) {
      return {
        ok: true,
        json: async () => ({ ...mockExpenses[0], status: "approved" }),
      } as Response;
    }

    if (method === "PATCH" && url.includes("/reject")) {
      return {
        ok: true,
        json: async () => ({ ...mockExpenses[1], status: "rejected" }),
      } as Response;
    }

    return {
      ok: true,
      json: async () => mockExpenses,
    } as Response;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders expense approval queue", async () => {
  renderApp();
  expect(
    screen.getByRole("heading", { level: 1, name: /expense approval queue/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("search", { name: /filter expenses/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /skip to expense results/i })
  ).toBeInTheDocument();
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

test("approves a pending expense", async () => {
  renderApp();

  await waitFor(() => {
    expect(
      screen.getAllByRole("button", { name: /approve expense/i }).length
    ).toBeGreaterThan(0);
  });

  await userEvent.click(
    screen.getAllByRole("button", { name: /approve expense/i })[0]
  );

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/expenses\/\d+\/approve$/),
      expect.objectContaining({ method: "PATCH" })
    );
  });
});

test("shows error boundary when fetch fails", async () => {
  jest.spyOn(global, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));

  renderApp();

  expect(
    await screen.findByText(/something went wrong/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/failed to fetch/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /try again/i })
  ).toBeInTheDocument();
});

test("keeps approve actions and shows an error when approve fails", async () => {
  jest.spyOn(global, "fetch").mockImplementation(async (input, init) => {
    const url = String(input);
    const method = init?.method ?? "GET";

    if (method === "PATCH" && url.includes("/approve")) {
      throw new TypeError("Failed to fetch");
    }

    return {
      ok: true,
      json: async () => mockExpenses,
    } as Response;
  });

  renderApp();

  await waitFor(() => {
    expect(
      screen.getAllByRole("button", { name: /approve expense/i }).length
    ).toBeGreaterThan(0);
  });

  await userEvent.click(
    screen.getAllByRole("button", { name: /approve expense/i })[0]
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
  expect(screen.getByText("Steve Kam")).toBeInTheDocument();
  expect(screen.queryByText(/failed to fetch/i)).not.toBeInTheDocument();
});
