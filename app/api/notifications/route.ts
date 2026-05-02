import { NextRequest, NextResponse } from "next/server";

const API_URL = "http://20.207.122.201/evaluation-service/notifications";

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnYTA4MjJAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjg1MiwiaWF0IjoxNzc3NzAxOTUyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiOGZkM2NlNGUtMjJlYy00ZDdlLTgzZjYtMDc1MTViY2QxMzlhIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZyBjaGV0aGFuIGFrYXNoIiwic3ViIjoiOGQ3MjI1MGEtOWUzMC00YzgwLTk5MTUtZmYxNzJhNmIwOGUyIn0sImVtYWlsIjoiZ2EwODIyQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoiZyBjaGV0aGFuIGFrYXNoIiwicm9sbE5vIjoicmEyMzExMDI4MDEwMDU5IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiOGQ3MjI1MGEtOWUzMC00YzgwLTk5MTUtZmYxNzJhNmIwOGUyIiwiY2xpZW50U2VjcmV0Ijoic2pFTlhoVmdScEhhZVlwVyJ9.-KgshJIoZC9bSAZwPNwqVLhH0AQKq1C4eMcelD8oqT4";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "10";
  const notificationType = searchParams.get("notification_type");

  const params = new URLSearchParams();
  params.set("page", page);
  params.set("limit", limit);

  if (notificationType) {
    params.set("notification_type", notificationType);
  }

  const response = await fetch(`${API_URL}?${params.toString()}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${TOKEN}`,
    },
    cache: "no-store",
  });

  const data = await response.json().catch(() => ({ notifications: [] }));

  return NextResponse.json(data, { status: response.status });
}