const SETTINGS_PREFIX = "interviewSettings";

export const DEFAULT_SETTINGS = {
  role: "Frontend Developer",
  experience: "3 Years",
  difficulty: "Medium",
  topics: ["JavaScript", "React", "Next.js"],
  resumePersonalization: true,
  questionCount: 5,
};

function isBrowser() {
  return typeof window !== "undefined";
}

function getSettingsKey(userId) {
  if (!userId) {
    return null;
  }

  return `${SETTINGS_PREFIX}_${userId}`;
}

function normalizeSettings(settings = {}) {
  return {
    ...DEFAULT_SETTINGS,
    ...settings,

    topics:
      Array.isArray(settings?.topics) && settings.topics.length > 0
        ? settings.topics
        : [...DEFAULT_SETTINGS.topics],

    questionCount:
      Number(settings?.questionCount) > 0
        ? Number(settings.questionCount)
        : DEFAULT_SETTINGS.questionCount,

    resumePersonalization:
      typeof settings?.resumePersonalization === "boolean"
        ? settings.resumePersonalization
        : DEFAULT_SETTINGS.resumePersonalization,
  };
}

export function getSettings(userId) {
  if (!isBrowser()) {
    return {
      ...DEFAULT_SETTINGS,
      topics: [...DEFAULT_SETTINGS.topics],
    };
  }

  const key = getSettingsKey(userId);

  if (!key) {
    return {
      ...DEFAULT_SETTINGS,
      topics: [...DEFAULT_SETTINGS.topics],
    };
  }

  try {
    const stored = localStorage.getItem(key);

    if (!stored) {
      return {
        ...DEFAULT_SETTINGS,
        topics: [...DEFAULT_SETTINGS.topics],
      };
    }

    const parsed = JSON.parse(stored);

    if (!parsed || typeof parsed !== "object") {
      return {
        ...DEFAULT_SETTINGS,
        topics: [...DEFAULT_SETTINGS.topics],
      };
    }

    return normalizeSettings(parsed);
  } catch (error) {
    console.error("Failed to read interview settings:", error);

    return {
      ...DEFAULT_SETTINGS,
      topics: [...DEFAULT_SETTINGS.topics],
    };
  }
}

export function saveSettings(settings, userId) {
  if (!isBrowser() || !userId) {
    return false;
  }

  const key = getSettingsKey(userId);

  if (!key) {
    return false;
  }

  try {
    const normalizedSettings = normalizeSettings(settings);

    localStorage.setItem(key, JSON.stringify(normalizedSettings));

    window.dispatchEvent(new Event("interviewSettingsUpdated"));

    return true;
  } catch (error) {
    console.error("Failed to save interview settings:", error);

    return false;
  }
}

export function resetSettings(userId) {
  if (!isBrowser() || !userId) {
    return {
      ...DEFAULT_SETTINGS,
      topics: [...DEFAULT_SETTINGS.topics],
    };
  }

  const key = getSettingsKey(userId);

  if (!key) {
    return {
      ...DEFAULT_SETTINGS,
      topics: [...DEFAULT_SETTINGS.topics],
    };
  }

  const resetValue = {
    ...DEFAULT_SETTINGS,
    topics: [...DEFAULT_SETTINGS.topics],
  };

  try {
    localStorage.setItem(key, JSON.stringify(resetValue));

    window.dispatchEvent(new Event("interviewSettingsUpdated"));
  } catch (error) {
    console.error("Failed to reset interview settings:", error);
  }

  return resetValue;
}

export function clearSettings(userId) {
  if (!isBrowser() || !userId) {
    return false;
  }

  const key = getSettingsKey(userId);

  if (!key) {
    return false;
  }

  try {
    localStorage.removeItem(key);

    window.dispatchEvent(new Event("interviewSettingsUpdated"));

    return true;
  } catch (error) {
    console.error("Failed to clear interview settings:", error);

    return false;
  }
}
