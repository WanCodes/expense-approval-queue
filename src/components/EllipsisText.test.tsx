import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EllipsisText } from "./EllipsisText";

describe("EllipsisText", () => {
  it("renders the text and exposes the full value for hover", async () => {
    render(<EllipsisText text="20/01/2026, 09:15" />);

    const text = screen.getByText("20/01/2026, 09:15");
    expect(text).toHaveAttribute("title", "20/01/2026, 09:15");

    await userEvent.hover(text);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "20/01/2026, 09:15"
    );
  });
});
