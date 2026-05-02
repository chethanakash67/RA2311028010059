import { NextRequest, NextResponse } from "next/server";

const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";
const TOKEN = "YOUR_ACCESS_TOKEN_HERE";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const response = await fetch(LOG_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  return NextResponse.json(data, { status: response.status });
}