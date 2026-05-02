import { logEvent } from "./logger";

export type NotificationType = "Event" | "Result" | "Placement";

export type CampusNotification = {
  ID: string;
  Type: NotificationType;
  Message: string;
  Timestamp: string;
};

const API_URL = "/api/notifications";

export async function getNotifications(
  page: number,
  limit: number,
  type: NotificationType | "All"
) {
  const params = new URLSearchParams();

  params.set("page", String(page));
  params.set("limit", String(limit));

  if (type !== "All") {
    params.set("notification_type", type);
  }

  await logEvent("frontend", "info", "api", "Started fetching notifications");

  const response = await fetch(`${API_URL}?${params.toString()}`);

  if (!response.ok) {
    await logEvent("frontend", "error", "api", "Failed to fetch notifications");
    throw new Error("Unable to load notifications");
  }

  const data = await response.json();

  await logEvent("frontend", "info", "api", "Notifications fetched successfully");

  return data.notifications as CampusNotification[];
}