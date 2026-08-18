export const AUTH_KEY = "interviewai_auth";
export const USERS_KEY = "interviewai_users";

export function getUserStorageKey(userId, key) {
  if (!userId) {
    return null;
  }

  return `interviewai_user_${userId}_${key}`;
}

function isBrowser() {
  return typeof window !== "undefined";
}

export function getUsers() {
  if (!isBrowser()) {
    return [];
  }

  try {
    const users = localStorage.getItem(USERS_KEY);

    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error("Failed to read users:", error);

    return [];
  }
}

export function saveUsers(users) {
  if (!isBrowser()) {
    return;
  }

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
  if (!isBrowser()) {
    return null;
  }

  try {
    const user = localStorage.getItem(AUTH_KEY);

    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Failed to read current user:", error);

    return null;
  }
}

export function saveCurrentUser(user) {
  if (!isBrowser()) {
    return;
  }

  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function clearCurrentUser() {
  if (!isBrowser()) {
    return;
  }

  localStorage.removeItem(AUTH_KEY);
}

const LEGACY_MIGRATION_KEY = "interviewai_legacy_migrated_user";

export function migrateLegacyUserData(userId) {
  if (!isBrowser() || !userId) {
    return;
  }

  try {
    const migratedUserId = localStorage.getItem(LEGACY_MIGRATION_KEY);

    if (migratedUserId) {
      return;
    }

    const migrations = [
      {
        oldKey: "interviewHistory",
        newKey: getUserStorageKey(userId, "interviews"),
      },

      {
        oldKey: "latestInterviewResult",
        newKey: getUserStorageKey(userId, "latestResult"),
      },

      {
        oldKey: "interviewSettings",
        newKey: getUserStorageKey(userId, "settings"),
      },

      {
        oldKey: "resumeAnalysis",
        newKey: getUserStorageKey(userId, "resumeAnalysis"),
      },

      {
        oldKey: "selectedInterviewResult",
        newKey: getUserStorageKey(userId, "selectedResult"),
      },
    ];

    let migratedSomething = false;

    for (const migration of migrations) {
      const oldData = localStorage.getItem(migration.oldKey);

      if (!oldData) {
        continue;
      }

      const existingNewData = localStorage.getItem(migration.newKey);

      if (!existingNewData) {
        localStorage.setItem(migration.newKey, oldData);

        migratedSomething = true;
      }
    }

    localStorage.setItem(LEGACY_MIGRATION_KEY, userId);

    console.log(
      migratedSomething
        ? "Legacy InterviewAI data migrated successfully."
        : "No legacy InterviewAI data found.",
    );
  } catch (error) {
    console.error("Failed to migrate legacy user data:", error);
  }
}

export function createUser({
  name,
  email,
  password,
  department,
  role,
  experience,
}) {
  const users = getUsers();

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email.toLowerCase() === normalizedEmail,
  );

  if (existingUser) {
    throw new Error(
      "An account with this email already exists. Please login instead.",
    );
  }

  const newUser = {
    id: crypto.randomUUID(),

    name: name.trim(),

    email: normalizedEmail,

    password,

    department: department || "",

    role: role || "",

    experience: experience || "",

    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  saveUsers(users);

  const sessionUser = {
    id: newUser.id,

    name: newUser.name,

    email: newUser.email,

    department: newUser.department,

    role: newUser.role,

    experience: newUser.experience,
  };

  saveCurrentUser(sessionUser);

  migrateLegacyUserData(sessionUser.id);

  return sessionUser;
}

export function loginUser({ email, password }) {
  const users = getUsers();

  const normalizedEmail = email.trim().toLowerCase();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === normalizedEmail &&
      item.password === password,
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const sessionUser = {
    id: user.id,

    name: user.name,

    email: user.email,

    department: user.department || "",

    role: user.role || "",

    experience: user.experience || "",
  };

  saveCurrentUser(sessionUser);

  migrateLegacyUserData(sessionUser.id);

  return sessionUser;
}
