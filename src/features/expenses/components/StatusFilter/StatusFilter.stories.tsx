import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ExpenseStatusFilter } from "../../types/expense";
import { StatusFilter } from "./StatusFilter";

const meta: Meta<typeof StatusFilter> = {
  title: "Expenses/StatusFilter",
  component: StatusFilter,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StatusFilter>;

export const All: Story = {
  args: {
    value: "all",
    onChange: () => undefined,
  },
};

export const Interactive: Story = {
  render: function InteractiveFilter() {
    const [value, setValue] = useState<ExpenseStatusFilter>("all");
    return <StatusFilter value={value} onChange={setValue} />;
  },
};
