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

export interface ApiMessage {
  status: string;
  message: string;
}

export function formatApiMessage(
  status: ApiResponseStatus,
  message: string
): ApiMessage {
  return { status, message };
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

function formatStatusLabel(status: ApiResponseStatus): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function getApiSummary(response: ApiResponse): string {
  return `${formatStatusLabel(response.status)}: ${response.message}`;
}

export function isResponseReady(response: ApiResponse): boolean {
  return response.status === "success" && response.message.trim().length > 0;
}