import type { Meta, StoryObj } from "@storybook/react";
import { Stack } from "@mui/material";
import { StatusChip } from "./StatusChip";

const meta: Meta<typeof StatusChip> = {
  title: "Expenses/StatusChip",
  component: StatusChip,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StatusChip>;

export const Pending: Story = {
  args: { status: "pending" },
};

export const Approved: Story = {
  args: { status: "approved" },
};

export const Rejected: Story = {
  args: { status: "rejected" },
};

export const AllStatuses: Story = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <StatusChip status="pending" />
      <StatusChip status="approved" />
      <StatusChip status="rejected" />
    </Stack>
  ),
};
