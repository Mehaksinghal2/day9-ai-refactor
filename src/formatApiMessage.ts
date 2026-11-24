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