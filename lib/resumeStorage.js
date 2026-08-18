import { getCurrentUser, getUserStorageKey } from "@/lib/auth";

const RESUME_ANALYSIS_KEY = "resumeAnalysis";

function isBrowser() {
  return typeof window !== "undefined";
}

function getResumeKey() {
  if (!isBrowser()) {
    return null;
  }

  const user = getCurrentUser();

  if (!user?.id) {
    return null;
  }

  return getUserStorageKey(user.id, RESUME_ANALYSIS_KEY);
}

export function getResumeAnalysis() {
  if (!isBrowser()) {
    return null;
  }

  const key = getResumeKey();

  if (!key) {
    return null;
  }

  try {
    const stored = localStorage.getItem(key);

    if (!stored) {
      return null;
    }

    return JSON.parse(stored);
  } catch (error) {
    console.error("Failed to read resume analysis:", error);

    return null;
  }
}

export function saveResumeAnalysis(analysis) {
  if (!isBrowser()) {
    return false;
  }

  const key = getResumeKey();

  if (!key) {
    console.error("Cannot save resume analysis: no authenticated user.");

    return false;
  }

  try {
    localStorage.setItem(key, JSON.stringify(analysis));

    window.dispatchEvent(new Event("resumeAnalysisUpdated"));

    return true;
  } catch (error) {
    console.error("Failed to save resume analysis:", error);

    return false;
  }
}

export function clearResumeAnalysis() {
  if (!isBrowser()) {
    return false;
  }

  const key = getResumeKey();

  if (!key) {
    return false;
  }

  try {
    localStorage.removeItem(key);

    window.dispatchEvent(new Event("resumeAnalysisUpdated"));

    return true;
  } catch (error) {
    console.error("Failed to clear resume analysis:", error);

    return false;
  }
}
