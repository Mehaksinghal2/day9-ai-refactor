# Day 8 – AI-Assisted Practice

## 1. AI Tool Used

GitHub Copilot

## 2. Purpose

The purpose was to use AI assistance for a small, supervised, application-level TypeScript task while understanding and reviewing the generated code instead of blindly accepting it.

## 3. Task

Create a small strongly typed TypeScript helper function named `formatApiMessage`.

The function should accept `status` and `message` as strings and return an object containing both values.

## 4. Prompt Given to GitHub Copilot

> Create a small strongly typed TypeScript helper function named formatApiMessage. It should accept status and message as strings and return an object containing both values. Keep the implementation simple and suitable for a small application-level task.

## 5. Initial AI-Generated Output

GitHub Copilot generated:

```typescript
export function formatApiMessage(
  status: string,
  message: string
): { status: string; message: string } {
  return { status, message };
}
```

## 6. Review and Manual Improvement

I reviewed the generated code to understand the function parameters, return type, and returned object.

The initial code used an inline return type. I manually improved it by creating a reusable `ApiMessage` type.

Final code:

```typescript
type ApiMessage = {
  status: string;
  message: string;
};

export function formatApiMessage(
  status: string,
  message: string
): ApiMessage {
  return { status, message };
}
```

## 7. Testing

I created unit tests for two scenarios:

1. Successful API message:
   - Status: `OK`
   - Message: `API is running`

2. Error API message:
   - Status: `ERROR`
   - Message: `Something went wrong`

The tests were executed using:

```text
npm test
```

## 8. Test Result

Test Files: 1 passed (1)

Tests: 2 passed (2)

Both test cases passed successfully.

## 9. Learning / Takeaway

I learned that AI-generated code should be reviewed and understood before accepting it. I also practiced manually improving the generated code and validating the final implementation with tests.

The AI assistance was used only for a small, supervised starter-sized application task.