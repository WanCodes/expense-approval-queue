import type { Meta, StoryObj } from "@storybook/react";
import { http, HttpResponse, delay } from "msw";
import { buildMixedExpenses, buildPendingExpenses } from "../../mocks/factories/expenseFactory";
import { createExpenseHandlers } from "../../mocks/handlers/expenses";
import { ExpenseQueue } from "./ExpenseQueue";

const meta: Meta<typeof ExpenseQueue> = {
  title: "Expenses/ExpenseQueue",
  component: ExpenseQueue,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ExpenseQueue>;

export const Default: Story = {
  parameters: {
    msw: {
      handlers: createExpenseHandlers(buildMixedExpenses(12)),
    },
  },
};

export const PendingHeavy: Story = {
  parameters: {
    msw: {
      handlers: createExpenseHandlers(buildPendingExpenses(15)),
    },
  },
};

export const EmptyResults: Story = {
  parameters: {
    msw: {
      handlers: createExpenseHandlers([]),
    },
  },
};

export const LoadingError: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get("http://localhost:4001/api/expenses", async () => {
          await delay(400);
          return HttpResponse.json(
            { message: "Failed to fetch" },
            { status: 500 }
          );
        }),
      ],
    },
  },
};
