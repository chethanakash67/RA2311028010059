const LOGGING_API_URL = "/api/logs";

type LogLevel = "info" | "warn" | "error" | "fatal" | "debug";

export async function logEvent(
  stack: "frontend",
  level: LogLevel,
  pkg: string,
  message: string
) {
  try {
    await fetch(LOGGING_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });
  } catch {}
}