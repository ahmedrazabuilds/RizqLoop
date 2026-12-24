"use client";

import { useSyncExternalStore } from "react";
import { DEMO_WASTE_ENTRIES } from "./demoData";
import { WasteEntry } from "./types";

const ENTRIES_STORAGE_KEY = "rizqloop_waste_entries_v1";
const BIJLI_SHARE_STORAGE_KEY = "rizqloop_bijli_share_v1";
const STORAGE_EVENT = "rizqloop-storage";

let cachedRawEntries: string | null = null;
let cachedEntries: WasteEntry[] = DEMO_WASTE_ENTRIES;

function emitStorageChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }
}

function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

export function loadWasteEntries(): WasteEntry[] {
  if (typeof window === "undefined") {
    return DEMO_WASTE_ENTRIES;
  }

  try {
    const raw = window.localStorage.getItem(ENTRIES_STORAGE_KEY);
    if (!raw) {
      const serialized = JSON.stringify(DEMO_WASTE_ENTRIES);
      window.localStorage.setItem(ENTRIES_STORAGE_KEY, serialized);
      cachedRawEntries = serialized;
      cachedEntries = DEMO_WASTE_ENTRIES;
      return cachedEntries;
    }
    if (raw === cachedRawEntries) {
      return cachedEntries;
    }
    const parsed = JSON.parse(raw) as WasteEntry[];
    cachedRawEntries = raw;
    cachedEntries = Array.isArray(parsed) ? parsed : DEMO_WASTE_ENTRIES;
    return cachedEntries;
  } catch {
    return DEMO_WASTE_ENTRIES;
  }
}

export function saveWasteEntries(entries: WasteEntry[]): void {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(entries);
  cachedRawEntries = serialized;
  cachedEntries = entries;
  window.localStorage.setItem(ENTRIES_STORAGE_KEY, serialized);
  emitStorageChange();
}

export function resetDemoData(): WasteEntry[] {
  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(DEMO_WASTE_ENTRIES);
    cachedRawEntries = serialized;
    cachedEntries = DEMO_WASTE_ENTRIES;
    window.localStorage.setItem(ENTRIES_STORAGE_KEY, serialized);
    window.localStorage.setItem(BIJLI_SHARE_STORAGE_KEY, "50");
    emitStorageChange();
  }
  return DEMO_WASTE_ENTRIES;
}

export function loadBijliShare(): number {
  if (typeof window === "undefined") return 50;
  const raw = window.localStorage.getItem(BIJLI_SHARE_STORAGE_KEY);
  const num = raw ? Number(raw) : 50;
  return Number.isFinite(num) ? Math.min(100, Math.max(0, num)) : 50;
}

export function saveBijliShare(percent: number): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(BIJLI_SHARE_STORAGE_KEY, String(percent));
  emitStorageChange();
}

export function useWasteEntries(): WasteEntry[] {
  return useSyncExternalStore(
    subscribeStorage,
    loadWasteEntries,
    () => DEMO_WASTE_ENTRIES
  );
}

export function useBijliShare(): number {
  return useSyncExternalStore(
    subscribeStorage,
    loadBijliShare,
    () => 50
  );
}
