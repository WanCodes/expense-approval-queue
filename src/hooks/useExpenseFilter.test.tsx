import { act, renderHook, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { useExpenseFilter } from "./useExpenseFilter";

function wrapper(initialPath: string) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <MemoryRouter initialEntries={[initialPath]}>{children}</MemoryRouter>
    );
  };
}

describe("useExpenseFilter", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("reads status and search from the URL", () => {
    const { result } = renderHook(() => useExpenseFilter(), {
      wrapper: wrapper("/?status=pending&search=uber"),
    });

    expect(result.current.statusFilter).toBe("pending");
    expect(result.current.search).toBe("uber");
    expect(result.current.searchInput).toBe("uber");
  });

  it("defaults invalid status to all", () => {
    const { result } = renderHook(() => useExpenseFilter(), {
      wrapper: wrapper("/?status=nope"),
    });

    expect(result.current.statusFilter).toBe("all");
  });

  it("updates status in the URL", () => {
    const { result } = renderHook(() => useExpenseFilter(), {
      wrapper: wrapper("/"),
    });

    act(() => {
      result.current.setStatusFilter("approved");
    });

    expect(result.current.statusFilter).toBe("approved");
  });

  it("clears status when set to all", () => {
    const { result } = renderHook(() => useExpenseFilter(), {
      wrapper: wrapper("/?status=pending"),
    });

    act(() => {
      result.current.setStatusFilter("all");
    });

    expect(result.current.statusFilter).toBe("all");
  });

  it("debounces search updates into the URL", async () => {
    const { result } = renderHook(() => useExpenseFilter(), {
      wrapper: wrapper("/"),
    });

    act(() => {
      result.current.setSearchInput("jane");
    });

    expect(result.current.search).toBe("");

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.search).toBe("jane");
    });
  });

  it("clears search param when input is emptied", async () => {
    const { result } = renderHook(() => useExpenseFilter(), {
      wrapper: wrapper("/?search=uber"),
    });

    act(() => {
      result.current.setSearchInput("  ");
    });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.search).toBe("");
    });
  });
});
