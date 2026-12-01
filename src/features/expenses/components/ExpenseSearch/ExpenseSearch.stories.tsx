import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ExpenseSearch } from "./ExpenseSearch";

const meta: Meta<typeof ExpenseSearch> = {
  title: "Expenses/ExpenseSearch",
  component: ExpenseSearch,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ExpenseSearch>;

export const Empty: Story = {
  args: {
    value: "",
    onChange: () => undefined,
  },
};

export const WithValue: Story = {
  args: {
    value: "Uber",
    onChange: () => undefined,
  },
};

export const Interactive: Story = {
  render: function InteractiveSearch() {
    const [value, setValue] = useState("");
    return <ExpenseSearch value={value} onChange={setValue} />;
  },
};
