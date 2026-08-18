"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";

import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/components/AuthProvider";

import { getSettings } from "@/lib/settingsStorage";

import {
  INTERVIEW_DEPARTMENTS,
  getDepartmentConfig,
} from "@/lib/interviewConfig";

import InterviewSetup from "./InterviewSetup";

const InterviewSession = dynamic(() => import("./InterviewSession"), {
  loading: () => (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          Loading interview session...
        </div>
      </div>
    </div>
  ),
});

const PRACTICE_TOPICS = [
  "JavaScript",
  "React",
  "Next.js",
  "CSS",
  "TypeScript",
  "System Design",
];

const EXPERIENCE_OPTIONS = [
  "Fresher",
  "1 Year",
  "2 Years",
  "3 Years",
  "5+ Years",
];

const QUESTION_COUNTS = [5, 7, 10];

function normalizeDepartment(department) {
  if (typeof department !== "string") {
    return "";
  }

  const value = department.trim();

  if (!value) {
    return "";
  }

  if (INTERVIEW_DEPARTMENTS[value]) {
    return value;
  }

  const exactLabelMatch = Object.entries(INTERVIEW_DEPARTMENTS).find(
    ([, config]) => config?.label?.trim() === value,
  );

  if (exactLabelMatch) {
    return exactLabelMatch[0];
  }

  const lowerValue = value.toLowerCase();

  const caseInsensitiveMatch = Object.entries(INTERVIEW_DEPARTMENTS).find(
    ([key, config]) =>
      key.toLowerCase() === lowerValue ||
      config?.label?.trim()?.toLowerCase() === lowerValue,
  );

  return caseInsensitiveMatch ? caseInsensitiveMatch[0] : "";
}

export default function InterviewPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { user, loading: authLoading } = useAuth();

  const practiceTopicFromUrl = searchParams.get("practice");

  const practiceTopic = PRACTICE_TOPICS.includes(practiceTopicFromUrl)
    ? practiceTopicFromUrl
    : null;

  const isPracticeMode = Boolean(practiceTopic);

  const [department, setDepartment] = useState("");

  const [accountDepartment, setAccountDepartment] = useState("");

  const [practiceOtherDepartment, setPracticeOtherDepartment] = useState(false);

  const [role, setRole] = useState("");

  const [experience, setExperience] = useState("");

  const [difficulty, setDifficulty] = useState("Medium");

  const [questionCount, setQuestionCount] = useState(5);

  const [selectedTopics, setSelectedTopics] = useState([]);

  const [resumePersonalization, setResumePersonalization] = useState(true);

  const [hasResume, setHasResume] = useState(false);

  const [questions, setQuestions] = useState([]);

  const [started, setStarted] = useState(false);

  const [generatingInterview, setGeneratingInterview] = useState(false);

  const [generationError, setGenerationError] = useState("");

  const departmentConfig = department
    ? getDepartmentConfig(department)
    : {
        label: "",
        description: "",
        icon: "💼",
        roles: [],
        topics: [],
      };

  const availableRoles = departmentConfig?.roles || [];

  const availableTopics = departmentConfig?.topics || [];

  const effectiveTopics =
    isPracticeMode && practiceTopic ? [practiceTopic] : selectedTopics;

  const effectiveDifficulty = isPracticeMode ? "Medium" : difficulty;

  const isDifferentPracticeDepartment = Boolean(
    practiceOtherDepartment &&
    department &&
    accountDepartment &&
    department !== accountDepartment,
  );

  const effectiveHasResume = hasResume && !isDifferentPracticeDepartment;

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      router.push("/login");
      return;
    }

    const userDepartment = normalizeDepartment(user?.department);

    if (!userDepartment) {
      setGenerationError(
        user?.department
          ? `Department "${user.department}" is not configured for interviews.`
          : "Your account does not have a valid department.",
      );

      return;
    }

    setAccountDepartment(userDepartment);

    setDepartment(userDepartment);

    setPracticeOtherDepartment(false);

    const config = getDepartmentConfig(userDepartment);

    if (!config) {
      setGenerationError(
        `Interview configuration not found for ${userDepartment}.`,
      );

      return;
    }

    const savedSettings = getSettings(user.id);

    const savedRole =
      savedSettings?.role && config.roles.includes(savedSettings.role)
        ? savedSettings.role
        : null;

    const userRole =
      user?.role && config.roles.includes(user.role) ? user.role : null;

    setRole(savedRole || userRole || config.roles[0] || "");

    const savedExperience = EXPERIENCE_OPTIONS.includes(
      savedSettings?.experience,
    )
      ? savedSettings.experience
      : null;

    const userExperience = EXPERIENCE_OPTIONS.includes(user?.experience)
      ? user.experience
      : null;

    setExperience(savedExperience || userExperience || "Fresher");

    if (!isPracticeMode && savedSettings?.difficulty) {
      setDifficulty(savedSettings.difficulty);
    }

    const savedQuestionCount = Number(savedSettings?.questionCount);

    if (QUESTION_COUNTS.includes(savedQuestionCount)) {
      setQuestionCount(savedQuestionCount);
    }

    if (typeof savedSettings?.resumePersonalization === "boolean") {
      setResumePersonalization(savedSettings.resumePersonalization);
    }

    if (!isPracticeMode) {
      const savedTopics = Array.isArray(savedSettings?.topics)
        ? savedSettings.topics
        : [];

      const validTopics = savedTopics.filter((topic) =>
        config.topics.includes(topic),
      );

      setSelectedTopics(
        validTopics.length ? validTopics : config.topics.slice(0, 3),
      );
    }
  }, [user, authLoading, isPracticeMode, router]);

  useEffect(() => {
    if (!department) {
      return;
    }

    const config = getDepartmentConfig(department);

    if (!config) {
      return;
    }

    setRole((currentRole) => {
      if (config.roles.includes(currentRole)) {
        return currentRole;
      }

      return config.roles[0] || "";
    });

    if (!isPracticeMode) {
      setSelectedTopics((currentTopics) => {
        const validTopics = currentTopics.filter((topic) =>
          config.topics.includes(topic),
        );

        return validTopics.length ? validTopics : config.topics.slice(0, 3);
      });
    }
  }, [department, isPracticeMode]);

  useEffect(() => {
    if (isPracticeMode && practiceTopic) {
      setSelectedTopics([practiceTopic]);
    }
  }, [isPracticeMode, practiceTopic]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const stored = localStorage.getItem("resumeAnalysis");

      setHasResume(Boolean(stored));
    } catch (error) {
      console.error("Failed to check resume:", error);
    }
  }, []);

  function getResumeAnalysis() {
    if (typeof window === "undefined") {
      return null;
    }

    try {
      const stored = localStorage.getItem("resumeAnalysis");

      if (!stored) {
        return null;
      }

      return JSON.parse(stored);
    } catch (error) {
      console.error("Failed to read resume analysis:", error);

      return null;
    }
  }

  function handlePracticeOtherDepartmentChange(enabled) {
    setPracticeOtherDepartment(enabled);

    setGenerationError("");

    if (!enabled) {
      setDepartment(accountDepartment);

      const config = getDepartmentConfig(accountDepartment);

      if (config) {
        const savedSettings = user?.id ? getSettings(user.id) : null;

        const savedRole =
          savedSettings?.role && config.roles.includes(savedSettings.role)
            ? savedSettings.role
            : null;

        const userRole =
          user?.role && config.roles.includes(user.role) ? user.role : null;

        setRole(savedRole || userRole || config.roles[0] || "");

        const savedTopics = Array.isArray(savedSettings?.topics)
          ? savedSettings.topics
          : [];

        const validTopics = savedTopics.filter((topic) =>
          config.topics.includes(topic),
        );

        setSelectedTopics(
          validTopics.length ? validTopics : config.topics.slice(0, 3),
        );
      }

      return;
    }
  }

  function handlePracticeDepartmentChange(newDepartment) {
    const normalized = normalizeDepartment(newDepartment);

    if (!normalized) {
      return;
    }

    const config = getDepartmentConfig(normalized);

    if (!config) {
      setGenerationError(
        `Interview configuration not found for ${normalized}.`,
      );

      return;
    }

    setGenerationError("");

    setDepartment(normalized);

    setRole(config.roles?.[0] || "");

    setSelectedTopics(config.topics?.slice(0, 3) || []);
  }

  function toggleTopic(topic) {
    if (isPracticeMode) {
      return;
    }

    setSelectedTopics((currentTopics) => {
      if (currentTopics.includes(topic)) {
        return currentTopics.filter((item) => item !== topic);
      }

      return [...currentTopics, topic];
    });
  }

  async function handleStartInterview() {
    if (!user) {
      router.push("/login");
      return;
    }

    if (!user.id) {
      setGenerationError(
        "Your account session is invalid. Please login again.",
      );

      return;
    }

    if (!department) {
      setGenerationError("Your account does not have a valid department.");

      return;
    }

    if (!role) {
      setGenerationError("Please select a job role.");

      return;
    }

    if (!experience) {
      setGenerationError("Please select your experience.");

      return;
    }

    if (effectiveTopics.length === 0) {
      setGenerationError("Please select at least one topic.");

      return;
    }

    try {
      setGeneratingInterview(true);

      setGenerationError("");

      const resumeAnalysis = getResumeAnalysis();

      setHasResume(Boolean(resumeAnalysis));

      const shouldPersonalize =
        resumePersonalization &&
        Boolean(resumeAnalysis) &&
        !isDifferentPracticeDepartment;

      const requestedQuestionCount = isPracticeMode ? 5 : Number(questionCount);

      const response = await fetch("/api/generate-interview", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          department,
          role,
          experience,
          difficulty: effectiveDifficulty,
          questionCount: requestedQuestionCount,
          resumePersonalization: shouldPersonalize,
          topics: effectiveTopics,
          resumeAnalysis,
          mode: isPracticeMode ? "practice" : "interview",
          practiceTopic: isPracticeMode ? practiceTopic : null,
          accountDepartment,
          isDifferentPracticeDepartment,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to generate interview.");
      }

      if (!Array.isArray(data.questions)) {
        throw new Error("AI did not return valid interview questions.");
      }

      if (data.questions.length !== requestedQuestionCount) {
        throw new Error(
          `AI must generate exactly ${requestedQuestionCount} questions.`,
        );
      }

      const normalizedQuestions = data.questions.map((item, index) => ({
        id: item?.id || `${Date.now()}-${index}`,

        question:
          typeof item?.question === "string" && item.question.trim()
            ? item.question.trim()
            : `Interview question ${index + 1}`,

        topic: isPracticeMode
          ? practiceTopic
          : item?.topic || effectiveTopics[index % effectiveTopics.length],

        difficulty: item?.difficulty || effectiveDifficulty,

        personalized: isDifferentPracticeDepartment
          ? false
          : Boolean(item?.personalized),

        source: isDifferentPracticeDepartment ? "" : item?.source || "",
      }));

      setQuestions(normalizedQuestions);

      setStarted(true);
    } catch (error) {
      console.error("Interview generation error:", error);

      setGenerationError(error?.message || "Failed to generate interview.");
    } finally {
      setGeneratingInterview(false);
    }
  }

  if (started) {
    return (
      <InterviewSession
        userId={user?.id}
        department={department}
        accountDepartment={accountDepartment}
        role={role}
        experience={experience}
        difficulty={effectiveDifficulty}
        topics={effectiveTopics}
        questions={questions}
        hasResume={effectiveHasResume}
        isDifferentPracticeDepartment={isDifferentPracticeDepartment}
        isPracticeMode={isPracticeMode}
        practiceTopic={practiceTopic}
        questionCount={questions.length}
        onExit={() => {
          setStarted(false);
          setQuestions([]);
        }}
      />
    );
  }

  if (authLoading || !user || !department || !role || !experience) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Sidebar />

        <main className="min-h-screen flex items-center justify-center">
          <div className="flex items-center gap-3 text-slate-400">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
            Loading interview settings...
          </div>
        </main>
      </div>
    );
  }

  return (
    <InterviewSetup
      isPracticeMode={isPracticeMode}
      practiceTopic={practiceTopic}
      isDifferentPracticeDepartment={isDifferentPracticeDepartment}
      departmentConfig={departmentConfig}
      accountDepartment={accountDepartment}
      practiceOtherDepartment={practiceOtherDepartment}
      department={department}
      role={role}
      setRole={setRole}
      experience={experience}
      setExperience={setExperience}
      difficulty={difficulty}
      effectiveDifficulty={effectiveDifficulty}
      setDifficulty={setDifficulty}
      questionCount={questionCount}
      setQuestionCount={setQuestionCount}
      availableRoles={availableRoles}
      availableTopics={availableTopics}
      selectedTopics={selectedTopics}
      toggleTopic={toggleTopic}
      resumePersonalization={resumePersonalization}
      hasResume={hasResume}
      generatingInterview={generatingInterview}
      effectiveTopics={effectiveTopics}
      generationError={generationError}
      handlePracticeOtherDepartmentChange={handlePracticeOtherDepartmentChange}
      handlePracticeDepartmentChange={handlePracticeDepartmentChange}
      handleStartInterview={handleStartInterview}
    />
  );
}
