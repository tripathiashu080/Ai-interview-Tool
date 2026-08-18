export function formatDate(date) {
  if (!date) {
    return "—";
  }

  try {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

export function getScore(item) {
  return Number(item?.overallScore || 0);
}

export function getQuestionCount(item) {
  return Number(
    item?.totalQuestions ||
      item?.evaluations?.length ||
      0
  );
}

export function isPracticeInterview(item) {
  return item?.mode === "practice";
}

export function getInterviewLabel(item, index) {
  if (isPracticeInterview(item)) {
    return `${item?.practiceTopic || "Practice"} ${
      index + 1
    }`;
  }

  return `Interview ${index + 1}`;
}

export function getInterviewRole(item) {
  return item?.role || "Frontend Developer";
}

export function getInterviewDifficulty(item) {
  return item?.difficulty || "Medium";
}

export function getInterviewExperience(item) {
  return item?.experience || "3 Years";
}