import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExpenseMobileSort } from "./ExpenseMobileSort";

describe("ExpenseMobileSort", () => {
  it("changes the sort field with the default direction", async () => {
    const onSortChange = jest.fn();

    render(
      <ExpenseMobileSort
        sortBy="date"
        sortDir="desc"
        onSortChange={onSortChange}
      />
    );

    await userEvent.click(screen.getByRole("combobox", { name: /sort/i }));
    await userEvent.click(await screen.findByRole("option", { name: /employee/i }));

    expect(onSortChange).toHaveBeenCalledWith("employee_name", "asc");
  });

  it("toggles the sort direction", async () => {
    const onSortChange = jest.fn();

    render(
      <ExpenseMobileSort
        sortBy="amount"
        sortDir="desc"
        onSortChange={onSortChange}
      />
    );

    await userEvent.click(
      screen.getByRole("button", {
        name: /change sort direction to ascending/i,
      })
    );

    expect(onSortChange).toHaveBeenCalledWith("amount", "asc");
  });
});
