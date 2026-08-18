import { getCurrentUser, getUserStorageKey } from "@/lib/auth";

const SELECTED_RESULT_KEY = "selectedResult";

function isBrowser() {
  return typeof window !== "undefined";
}

function getSelectedResultKey() {
  if (!isBrowser()) {
    return null;
  }

  const user = getCurrentUser();

  if (!user?.id) {
    return null;
  }

  return getUserStorageKey(user.id, SELECTED_RESULT_KEY);
}

export function getSelectedInterviewResult() {
  if (!isBrowser()) {
    return null;
  }

  const key = getSelectedResultKey();

  if (!key) {
    return null;
  }

  try {
    const stored = localStorage.getItem(key);

    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error("Failed to read selected interview result:", error);

    return null;
  }
}

export function saveSelectedInterviewResult(result) {
  if (!isBrowser()) {
    return false;
  }

  const key = getSelectedResultKey();

  if (!key) {
    return false;
  }

  try {
    localStorage.setItem(key, JSON.stringify(result));

    return true;
  } catch (error) {
    console.error("Failed to save selected interview result:", error);

    return false;
  }
}

export function clearSelectedInterviewResult() {
  if (!isBrowser()) {
    return false;
  }

  const key = getSelectedResultKey();

  if (!key) {
    return false;
  }

  localStorage.removeItem(key);

  return true;
}
