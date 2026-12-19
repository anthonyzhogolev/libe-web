type ApiErrorBody = {
  message?: string | string[];
};

export function extractApiErrorMessage(data: unknown): string | null {
  if (typeof data !== "object" || data === null) {
    return null;
  }
  const { message } = data as ApiErrorBody;
  if (Array.isArray(message)) {
    return message.join(", ");
  }
  return typeof message === "string" ? message : null;
}
