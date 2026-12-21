import { cookies } from "next/headers";

import { API_URL, AUTH_COOKIE } from "./config";
import type { EntryListDto } from "./types";

export async function listEntries(): Promise<EntryListDto | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) {
    return null;
  }

  const response = await fetch(`${API_URL}/entries`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Failed to load entries: ${response.status}`);
  }

  return (await response.json()) as EntryListDto;
}
