const HISTORY_PREFIX = "interviewHistory";
const LATEST_RESULT_PREFIX = "latestInterviewResult";

function isBrowser() {
  return typeof window !== "undefined";
}

function getHistoryKey(userId) {
  if (!userId) {
    return null;
  }

  return `${HISTORY_PREFIX}_${userId}`;
}

function getLatestResultKey(userId) {
  if (!userId) {
    return null;
  }

  return `${LATEST_RESULT_PREFIX}_${userId}`;
}

export function getInterviewHistory(userId) {
  if (!isBrowser() || !userId) {
    return [];
  }

  const key = getHistoryKey(userId);

  if (!key) {
    return [];
  }

  try {
    const stored = localStorage.getItem(key);

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to read interview history:", error);

    return [];
  }
}

export function getInterviewById(userId, id) {
  if (!userId || !id) {
    return null;
  }

  const history = getInterviewHistory(userId);

  return history.find((item) => String(item?.id) === String(id)) || null;
}

export function getLatestInterviewResult(userId) {
  if (!isBrowser() || !userId) {
    return null;
  }

  const key = getLatestResultKey(userId);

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
    console.error("Failed to read latest interview result:", error);

    return null;
  }
}

export function saveInterviewResult(result, userId) {
  if (!isBrowser() || !userId) {
    return false;
  }

  if (!result) {
    return false;
  }

  const historyKey = getHistoryKey(userId);
  const latestKey = getLatestResultKey(userId);

  try {
    const history = getInterviewHistory(userId);

    const updatedHistory = [
      result,

      ...history.filter((item) => String(item?.id) !== String(result?.id)),
    ].slice(0, 10);

    localStorage.setItem(historyKey, JSON.stringify(updatedHistory));

    localStorage.setItem(latestKey, JSON.stringify(result));

    window.dispatchEvent(new Event("interviewHistoryUpdated"));

    return true;
  } catch (error) {
    console.error("Failed to save interview result:", error);

    return false;
  }
}

export function clearInterviewHistory(userId) {
  if (!isBrowser() || !userId) {
    return false;
  }

  const historyKey = getHistoryKey(userId);
  const latestKey = getLatestResultKey(userId);

  try {
    localStorage.removeItem(historyKey);

    localStorage.removeItem(latestKey);

    window.dispatchEvent(new Event("interviewHistoryUpdated"));

    return true;
  } catch (error) {
    console.error("Failed to clear interview history:", error);

    return false;
  }
}
