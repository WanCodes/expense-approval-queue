import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { AppErrorBoundary } from "./AppErrorBoundary";

function ProblemChild({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Boom");
  }

  return <div>All good</div>;
}

function ResetHarness() {
  const [shouldThrow, setShouldThrow] = useState(true);

  return (
    <AppErrorBoundary
      key={shouldThrow ? "error" : "ok"}
      onReset={() => setShouldThrow(false)}
    >
      <ProblemChild shouldThrow={shouldThrow} />
    </AppErrorBoundary>
  );
}

describe("AppErrorBoundary", () => {
  const consoleError = jest
    .spyOn(console, "error")
    .mockImplementation(() => undefined);

  afterAll(() => {
    consoleError.mockRestore();
  });

  it("renders children when there is no error", () => {
    render(
      <AppErrorBoundary>
        <ProblemChild shouldThrow={false} />
      </AppErrorBoundary>
    );

    expect(screen.getByText("All good")).toBeInTheDocument();
  });

  it("shows fallback UI and recovers after try again", async () => {
    render(<ResetHarness />);

    expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
    expect(screen.getByText("Boom")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(await screen.findByText("All good")).toBeInTheDocument();
  });
});
