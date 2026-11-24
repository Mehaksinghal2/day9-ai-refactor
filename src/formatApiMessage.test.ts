import { describe, expect, it } from "vitest";
import { formatApiMessage } from "./formatApiMessage";

describe("formatApiMessage", () => {
  it("should format a successful API message", () => {
    const result = formatApiMessage("OK", "API is running");

    expect(result).toEqual({
      status: "OK",
      message: "API is running",
    });
  });

  it("should format an error API message", () => {
    const result = formatApiMessage("ERROR", "Something went wrong");

    expect(result).toEqual({
      status: "ERROR",
      message: "Something went wrong",
    });
  });
});