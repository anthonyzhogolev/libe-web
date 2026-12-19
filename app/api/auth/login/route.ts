import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { API_URL, AUTH_COOKIE } from "@/lib/api/config";
import type { AuthResponseDto, LoginDto } from "@/lib/api/types";

const TOKEN_MAX_AGE = 60 * 60 * 24 * 7;

export async function POST(request: Request): Promise<NextResponse> {
  const body = (await request.json()) as LoginDto;

  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error: unknown = await response.json().catch(() => null);
    return NextResponse.json(error, { status: response.status });
  }

  const data = (await response.json()) as AuthResponseDto;

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, data.accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TOKEN_MAX_AGE,
  });

  return NextResponse.json({ userId: data.userId }, { status: 201 });
}
