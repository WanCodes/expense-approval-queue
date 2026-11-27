import { getStatusColor } from "./getStatusColor";

describe("getStatusColor", () => {
  it("maps pending to warning", () => {
    expect(getStatusColor("pending")).toBe("warning");
  });

  it("maps approved to success", () => {
    expect(getStatusColor("approved")).toBe("success");
  });

  it("maps rejected to error", () => {
    expect(getStatusColor("rejected")).toBe("error");
  });

  it("falls back to default for unknown status", () => {
    expect(getStatusColor("unknown" as never)).toBe("default");
  });
});
