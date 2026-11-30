import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { ExpenseStatusFilter } from "../../types/expense";
import { StatusFilter } from "./StatusFilter";

function StatusFilterHarness({
  initialValue = "all" as ExpenseStatusFilter,
}: {
  initialValue?: ExpenseStatusFilter;
}) {
  const [value, setValue] = useState<ExpenseStatusFilter>(initialValue);
  return <StatusFilter value={value} onChange={setValue} />;
}

describe("StatusFilter", () => {
  it("updates the selected status in the UI", async () => {
    render(<StatusFilterHarness />);

    const statusControl = screen.getByRole("combobox", { name: /^status$/i });
    expect(statusControl).toHaveTextContent(/all/i);

    await userEvent.click(statusControl);
    await userEvent.click(
      await screen.findByRole("option", { name: /pending/i })
    );

    expect(
      screen.getByRole("combobox", { name: /^status$/i })
    ).toHaveTextContent(/pending/i);
  });
});
