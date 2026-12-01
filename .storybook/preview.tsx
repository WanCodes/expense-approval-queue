import type { Preview } from "@storybook/react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { initialize, mswLoader } from "msw-storybook-addon";
import { MemoryRouter } from "react-router-dom";
import { appTheme } from "../src/shared/theme";
import { createExpenseHandlers } from "../src/mocks/handlers/expenses";
import { withBasePath } from "./basePath";

initialize({
  onUnhandledRequest: "bypass",
  serviceWorker: {
    // Must match the GitHub Pages project path, not the domain root.
    url: withBasePath("mockServiceWorker.js"),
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
