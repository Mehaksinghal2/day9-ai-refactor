import { describe, expect, it } from "vitest";
import {
  formatApiMessage,
  formatApiResponse,
  getApiSummary,
  isResponseReady,
  type ApiResponse,
} from "./formatApiMessage";

describe("formatApiMessage", () => {
  it("formats a successful API message", () => {
    expect(formatApiMessage("success", "API is running")).toEqual({
      status: "success",
      message: "API is running",
    });
  });

  it("formats an error API message", () => {
    expect(formatApiMessage("error", "Something went wrong")).toEqual({
      status: "error",
      message: "Something went wrong",
    });
  });
});

describe("formatApiResponse", () => {
  it("formats a successful response", () => {
    expect(
      formatApiResponse({
        status: "success",
        message: "Request complete",
      })
    ).toEqual({
      status: "success",
      message: "Request complete",
      data: null,
      errorCode: null,
      isSuccess: true,
    });
  });

  it("formats an error response", () => {
    const result = formatApiResponse({
      status: "error",
      message: "Request failed",
    });

    expect(result.status).toBe("error");
    expect(result.isSuccess).toBe(false);
  });

  it("formats a loading response", () => {
    const result = formatApiResponse({
      status: "loading",
      message: "Please wait",
    });

    expect(result.status).toBe("loading");
    expect(result.isSuccess).toBe(false);
  });

  it("defaults data and errorCode when they are not provided", () => {
    const result = formatApiResponse({
      status: "loading",
      message: "Loading",
    });

    expect(result.data).toBeNull();
    expect(result.errorCode).toBeNull();
  });

  it("keeps string data", () => {
    const result = formatApiResponse({
      status: "success",
      message: "Loaded",
      data: "hello",
    });

    expect(result.data).toBe("hello");
  });

  it("keeps object data", () => {
    const data = { id: 7, name: "Ada" };

    expect(
      formatApiResponse({
        status: "success",
        message: "Loaded",
        data,
      }).data
    ).toBe(data);
  });

  it("keeps array data", () => {
    const data = ["one", "two"];

    expect(
      formatApiResponse({
        status: "success",
        message: "Loaded",
        data,
      }).data
    ).toBe(data);
  });

  it("keeps a provided error code", () => {
    const result = formatApiResponse({
      status: "error",
      message: "Not found",
      errorCode: "NOT_FOUND",
    });

    expect(result.errorCode).toBe("NOT_FOUND");
  });

  it("allows an empty message", () => {
    const result = formatApiResponse({
      status: "success",
      message: "",
    });

    expect(result.message).toBe("");
  });

  it("preserves an empty error code", () => {
    const result = formatApiResponse({
      status: "error",
      message: "Failed",
      errorCode: "",
    });

    expect(result.errorCode).toBe("");
  });

  it("sets isSuccess to true only for success", () => {
    const result = formatApiResponse({
      status: "success",
      message: "Done",
    });

    expect(result.isSuccess).toBe(true);
  });

  it("sets isSuccess to false for an error response", () => {
    const result = formatApiResponse({
      status: "error",
      message: "Failed",
    });

    expect(result.isSuccess).toBe(false);
  });

  it("sets isSuccess to false for a loading response", () => {
    const result = formatApiResponse({
      status: "loading",
      message: "Loading",
    });

    expect(result.isSuccess).toBe(false);
  });

  it("accepts explicit null data", () => {
    const result = formatApiResponse({
      status: "success",
      message: "No content",
      data: null,
    });

    expect(result.data).toBeNull();
  });

  // New test suggested by Qodo
  it("preserves falsy data values", () => {
    const falseResult = formatApiResponse({
      status: "success",
      message: "Loaded",
      data: false,
    });

    const zeroResult = formatApiResponse({
      status: "success",
      message: "Loaded",
      data: 0,
    });

    expect(falseResult.data).toBe(false);
    expect(zeroResult.data).toBe(0);
  });

  // New test suggested by Qodo
  it("defaults explicitly undefined optional fields to null", () => {
    const result = formatApiResponse({
      status: "success",
      message: "Loaded",
      data: undefined,
      errorCode: undefined,
    });

    expect(result.data).toBeNull();
    expect(result.errorCode).toBeNull();
  });
});

describe("getApiSummary", () => {
  it("returns a readable summary for a successful response", () => {
    const response: ApiResponse = formatApiResponse({
      status: "success",
      message: "Profile loaded",
    });

    expect(getApiSummary(response)).toBe("Success: Profile loaded");
  });

  it("returns a readable summary for an error response", () => {
    const response: ApiResponse = formatApiResponse({
      status: "error",
      message: "Profile not found",
    });

    expect(getApiSummary(response)).toBe("Error: Profile not found");
  });

  // New test suggested by Qodo
  it("returns a readable summary for a loading response", () => {
    const response: ApiResponse = formatApiResponse({
      status: "loading",
      message: "Please wait",
    });

    expect(getApiSummary(response)).toBe("Loading: Please wait");
  });
});

describe("isResponseReady", () => {
  it("returns true for a successful response with a meaningful message", () => {
    const response = formatApiResponse({
      status: "success",
      message: "Data loaded successfully",
    });

    expect(isResponseReady(response)).toBe(true);
  });

  it("returns false for a successful response with an empty message", () => {
    const response = formatApiResponse({
      status: "success",
      message: "",
    });

    expect(isResponseReady(response)).toBe(false);
  });

  it("returns false for a successful response with only spaces", () => {
    const response = formatApiResponse({
      status: "success",
      message: "   ",
    });

    expect(isResponseReady(response)).toBe(false);
  });

  it("returns false for an error response", () => {
    const response = formatApiResponse({
      status: "error",
      message: "Something went wrong",
      errorCode: "ERR_001",
    });

    expect(isResponseReady(response)).toBe(false);
  });

  it("returns false for a loading response", () => {
    const response = formatApiResponse({
      status: "loading",
      message: "Loading...",
    });

    expect(isResponseReady(response)).toBe(false);
  });

  it("returns true when visible text has surrounding whitespace", () => {
    const response = formatApiResponse({
      status: "success",
      message: "  Data loaded  ",
    });

    expect(isResponseReady(response)).toBe(true);
  });

  it("returns false when the message contains only tabs and newlines", () => {
    const response = formatApiResponse({
      status: "success",
      message: "\t\n  ",
    });

    expect(isResponseReady(response)).toBe(false);
  });
});