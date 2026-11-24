# Day 8 – AI-Assisted Practice

## 1. AI Tool Used

GitHub Copilot

## 2. Purpose

The purpose was to use AI assistance for a small, supervised, application-level TypeScript task while understanding, reviewing, manually improving, and testing the generated code instead of blindly accepting it.

## 3. Task

Create a small and realistic TypeScript utility for formatting and handling API responses.

The utility should:

- Use strongly typed API response statuses.
- Format API responses using a reusable function named `formatApiResponse`.
- Support `success`, `error`, and `loading` statuses.
- Accept an optional `data` value and optional `errorCode`.
- Default missing `data` and `errorCode` values appropriately.
- Provide an `isSuccess` flag.
- Provide a `getApiSummary` helper for creating a readable API summary.
- Include unit tests using Vitest.

## 4. Prompt Given to GitHub Copilot

> Create a small but realistic application-level TypeScript utility for formatting/validating API responses. Create a function named `formatApiResponse`. The input should be an object with `status: "success" | "error" | "loading"`, `message: string`, optional `data: unknown`, and optional `errorCode: string`. Return a typed `ApiResponse` with status, message, data, errorCode, and isSuccess. Default data to null and errorCode to null. Set isSuccess to true only for success. Also create a `getApiSummary` helper that returns a readable summary string. Use reusable types/interfaces, keep it beginner-friendly, avoid unnecessary classes or external libraries, and include 12+ Vitest test cases.

## 5. Initial AI-Generated Output

GitHub Copilot generated reusable TypeScript types and functions including:

```typescript
export type ApiResponseStatus = "success" | "error" | "loading";

export interface FormatApiResponseInput {
  status: ApiResponseStatus;
  message: string;
  data?: unknown;
  errorCode?: string;
}

export interface ApiResponse {
  status: ApiResponseStatus;
  message: string;
  data: unknown;
  errorCode: string | null;
  isSuccess: boolean;
}

export function formatApiResponse({
  status,
  message,
  data = null,
  errorCode,
}: FormatApiResponseInput): ApiResponse {
  return {
    status,
    message,
    data,
    errorCode: errorCode ?? null,
    isSuccess: status === "success",
  };
}

export function getApiSummary(response: ApiResponse): string {
  const statusLabel =
    response.status.charAt(0).toUpperCase() + response.status.slice(1);

  return `${statusLabel}: ${response.message}`;
}
```

The generated code also included the original `formatApiMessage` helper and its tests.

## 6. Review and Manual Improvement

I reviewed the generated code and checked how the types, functions, default values, and success flag worked.

I identified that the `formatApiMessage` function was using a generic `string` for the status even though the project already had a specific `ApiResponseStatus` type.

I manually improved the function by reusing the existing `ApiResponseStatus` type:

```typescript
export function formatApiMessage(
  status: ApiResponseStatus,
  message: string
): ApiMessage {
  return { status, message };
}
```

This makes the function strongly typed and restricts the status value to:

```text
success
error
loading
```

I also updated the related tests to use the valid typed status values.

## 7. Testing

I created and ran unit tests for:

- Successful API message
- Error API message
- Successful API response
- Error API response
- Loading API response
- Default `data` and `errorCode`
- String data
- Object data
- Array data
- Provided error code
- Empty message
- Empty error code
- `isSuccess` for success
- `isSuccess` for error
- `isSuccess` for loading
- Explicit null data
- Successful API summary
- Error API summary

The tests were executed using:

```text
npm test
```

## 8. Test Result

```text
Test Files  1 passed (1)
Tests       18 passed (18)
```

All 18 test cases passed successfully.

## 9. Learning / Takeaway

I learned that AI-generated code should be reviewed and understood before accepting it.

I practiced:

- Writing a clear prompt for GitHub Copilot.
- Understanding AI-generated TypeScript code.
- Reusing existing types to improve type safety.
- Writing and reviewing unit tests.
- Running tests to validate the implementation.
- Explaining what the AI generated and what I manually changed.

The AI assistance was used only for a small, supervised, starter-sized application task.