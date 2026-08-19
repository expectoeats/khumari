import { DEMO_CONTENT, DEMO_MENU_ITEMS, DEMO_SETTINGS, type MenuItem } from "@/lib/demo-data";

export const STORAGE_KEYS = {
  menu: "khumari_admin_menu_v1",
  content: "khumari_admin_content_v1",
  settings: "khumari_admin_settings_v1",
} as const;

function readFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeToStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getMenuItems(): MenuItem[] {
  return readFromStorage(STORAGE_KEYS.menu, DEMO_MENU_ITEMS);
}

export function saveMenuItems(items: MenuItem[]) {
  writeToStorage(STORAGE_KEYS.menu, items);
}

export function getSiteContent() {
  return readFromStorage(STORAGE_KEYS.content, DEMO_CONTENT);
}

export function saveSiteContent(content: typeof DEMO_CONTENT) {
  writeToStorage(STORAGE_KEYS.content, content);
}

export function getSiteSettings() {
  return readFromStorage(STORAGE_KEYS.settings, DEMO_SETTINGS);
}

export function saveSiteSettings(settings: typeof DEMO_SETTINGS) {
  writeToStorage(STORAGE_KEYS.settings, settings);
}
