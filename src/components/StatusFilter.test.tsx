import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StatusFilter } from "./StatusFilter";

describe("StatusFilter", () => {
  it("calls onChange when a status is selected", async () => {
    const onChange = jest.fn();
    render(<StatusFilter value="all" onChange={onChange} />);

    await userEvent.click(screen.getByLabelText(/status/i));
    await userEvent.click(await screen.findByRole("option", { name: /pending/i }));

    expect(onChange).toHaveBeenCalledWith("pending");
  });
});
