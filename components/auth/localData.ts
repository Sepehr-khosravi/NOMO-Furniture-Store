"use client";

import { getCurrentUser } from "@/components/auth/localAuth";

export function getUserStorageKey(section: "favorites" | "orders") {
  const user = getCurrentUser();

  if (!user) return null;

  return `noma-${section}-${user.id}`;
}

export function readUserData<T>(section: "favorites" | "orders"): T[] {
  const key = getUserStorageKey(section);

  if (!key) return [];

  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);

    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function saveUserData<T>(
  section: "favorites" | "orders",
  data: T[]
) {
  const key = getUserStorageKey(section);

  if (!key) return false;

  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event("noma-local-data-updated"));
    return true;
  } catch {
    return false;
  }
}