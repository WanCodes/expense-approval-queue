import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExpenseSearch } from "./ExpenseSearch";

describe("ExpenseSearch", () => {
  it("calls onChange when typing", async () => {
    const onChange = jest.fn();
    render(<ExpenseSearch value="" onChange={onChange} />);

    await userEvent.type(
      screen.getByRole("textbox", { name: /search/i }),
      "uber"
    );

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith("r");
  });

  it("clears the search value", async () => {
    const onChange = jest.fn();
    render(<ExpenseSearch value="uber" onChange={onChange} />);

    await userEvent.click(screen.getByLabelText(/clear search/i));

    expect(onChange).toHaveBeenCalledWith("");
  });
});
