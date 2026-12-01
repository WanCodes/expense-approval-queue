import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Box } from "@mui/material";
import { expenseFactory } from "../../../../mocks/factories/expenseFactory";
import { ExpenseTable } from "./ExpenseTable";

const meta: Meta<typeof ExpenseTable> = {
  title: "Expenses/ExpenseTable",
  component: ExpenseTable,
  tags: ["autodocs"],
  args: {
    sortBy: "date",
    sortDir: "desc",
    onSortChange: fn(),
    showActions: true,
  },
  decorators: [
    (Story) => (
      <Box sx={{ maxWidth: 960 }}>
        <Story />
      </Box>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ExpenseTable>;

export const WithMixedExpenses: Story = {
  args: {
    expenses: [
      expenseFactory.build({ status: "pending", employee_name: "Steve Kam" }),
      expenseFactory.build({ status: "pending", employee_name: "John Smith" }),
      expenseFactory.build({ status: "approved", employee_name: "Jane Doe" }),
      expenseFactory.build({ status: "rejected", employee_name: "Jim Beam" }),
    ],
  },
};

export const PendingOnly: Story = {
  args: {
    expenses: expenseFactory.buildList(5, { status: "pending" }),
  },
};

export const Empty: Story = {
  args: {
    expenses: [],
  },
};

export const WithoutActions: Story = {
  args: {
    showActions: false,
    expenses: expenseFactory.buildList(4, { status: "approved" }),
  },
};
