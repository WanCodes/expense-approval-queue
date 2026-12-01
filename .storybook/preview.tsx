import type { Preview } from "@storybook/react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { initialize, mswLoader } from "msw-storybook-addon";
import { MemoryRouter } from "react-router-dom";
import { appTheme } from "../src/shared/theme";
import { createExpenseHandlers } from "../src/mocks/handlers/expenses";

/**
 * Resolve the worker next to the current document.
 * On GitHub Pages that is /expense-approval-queue/mockServiceWorker.js;
 * locally it is /mockServiceWorker.js.
 */
function getMswWorkerUrl(): string {
  if (typeof window === "undefined") {
    return "/mockServiceWorker.js";
  }

  const basePath = window.location.pathname.replace(/\/[^/]*$/, "/");
  return `${basePath}mockServiceWorker.js`;
}

const mswWorkerUrl = getMswWorkerUrl();

initialize({
  onUnhandledRequest: "bypass",
  serviceWorker: {
    url: mswWorkerUrl,
    options: {
      // Keep scope under the Storybook path (required on project Pages).
      scope: mswWorkerUrl.replace(/mockServiceWorker\.js$/, ""),
    },
  },
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "padded",
    msw: {
      handlers: createExpenseHandlers(),
    },
  },
  loaders: [mswLoader],
  decorators: [
    (Story) => {
      const queryClient = new QueryClient({
        defaultOptions: {
          queries: { retry: false, refetchOnWindowFocus: false },
          mutations: { retry: false },
        },
      });

      return (
        <ThemeProvider theme={appTheme}>
          <CssBaseline />
          <QueryClientProvider client={queryClient}>
            <MemoryRouter>
              <Story />
            </MemoryRouter>
          </QueryClientProvider>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
