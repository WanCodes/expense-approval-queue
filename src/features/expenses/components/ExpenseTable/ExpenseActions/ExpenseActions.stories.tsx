import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ExpenseActions } from "./ExpenseActions";

const meta: Meta<typeof ExpenseActions> = {
  title: "Expenses/ExpenseActions",
  component: ExpenseActions,
  tags: ["autodocs"],
  args: {
    employeeName: "Steve Kam",
    onApprove: fn(),
    onReject: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof ExpenseActions>;

export const Pending: Story = {
  args: {
    status: "pending",
    isSubmitting: false,
  },
};

export const Saving: Story = {
  args: {
    status: "pending",
    isSubmitting: true,
  },
};

export const Disabled: Story = {
  args: {
    status: "pending",
    isSubmitting: false,
    disabled: true,
  },
};

export const HiddenWhenDecided: Story = {
  args: {
    status: "approved",
    isSubmitting: false,
  },
};
