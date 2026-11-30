import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { ExpenseSearch } from "./ExpenseSearch";

function SearchHarness({ initialValue = "" }: { initialValue?: string }) {
  const [value, setValue] = useState(initialValue);
  return <ExpenseSearch value={value} onChange={setValue} />;
}

describe("ExpenseSearch", () => {
  it("updates the search field value as the user types", async () => {
    render(<SearchHarness />);

    const input = screen.getByRole("textbox", { name: /search/i });
    await userEvent.type(input, "uber");

    expect(input).toHaveValue("uber");
    expect(
      screen.getByText(/search by employee name or merchant/i)
    ).toBeInTheDocument();
  });

  it("clears the visible search value", async () => {
    render(<SearchHarness initialValue="uber" />);

    expect(screen.getByRole("textbox", { name: /search/i })).toHaveValue(
      "uber"
    );

    await userEvent.click(screen.getByLabelText(/clear search/i));

    expect(screen.getByRole("textbox", { name: /search/i })).toHaveValue("");
  });
});
