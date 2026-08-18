"use client";

import { Brain, Play, Sparkles } from "lucide-react";

import {
  INTERVIEW_DEPARTMENTS,
  getDepartmentConfig,
} from "@/lib/interviewConfig";

import InterviewSummary from "./InterviewSummary";

export default function InterviewSetup({
  isPracticeMode,
  practiceTopic,
  isDifferentPracticeDepartment,
  departmentConfig,
  accountDepartment,
  practiceOtherDepartment,
  department,
  role,
  setRole,
  experience,
  setExperience,
  difficulty,
  effectiveDifficulty,
  setDifficulty,
  questionCount,
  setQuestionCount,
  availableRoles,
  availableTopics,
  selectedTopics,
  toggleTopic,
  resumePersonalization,
  hasResume,
  generatingInterview,
  effectiveTopics,
  generationError,
  handlePracticeOtherDepartmentChange,
  handlePracticeDepartmentChange,
  handleStartInterview,
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="min-h-screen p-6 md:p-10">
        <div className="mx-auto">
          <header className="mb-8 md:mt-0 mt-12">
            <div className="flex items-center gap-2 text-blue-500">
              <Sparkles size={18} />

              <span className="text-sm font-medium">AI Interview</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold">
                {isPracticeMode
                  ? `${practiceTopic} Practice`
                  : "Start a new interview"}
              </h1>

              {isPracticeMode && (
                <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
                  Practice Mode
                </span>
              )}

              {isDifferentPracticeDepartment && (
                <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
                  Other Department Practice
                </span>
              )}
            </div>

            <p className="mt-2 max-w-2xl text-slate-400">
              {isPracticeMode
                ? `Practice specifically for ${practiceTopic}.`
                : isDifferentPracticeDepartment
                  ? `Practice a ${departmentConfig?.label || department} interview without changing your account department.`
                  : "Configure your interview and let AI create a personalized interview based on your department, role, experience and resume."}
            </p>
          </header>

          <div className="grid max-w-6xl gap-8 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-semibold">
                {isPracticeMode ? "Practice setup" : "Interview setup"}
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Customize your interview experience.
              </p>

              <div className="mt-8">
                <p className="mb-2 text-sm font-medium">Department</p>

                <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                      {getDepartmentConfig(accountDepartment)?.icon || "💼"}
                    </div>

                    <div className="flex-1">
                      <p className="text-xs font-medium uppercase tracking-wide text-blue-400">
                        Your Account Department
                      </p>

                      <h3 className="mt-1 text-lg font-semibold">
                        {getDepartmentConfig(accountDepartment)?.label ||
                          accountDepartment}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        This department belongs to your account and will not be
                        changed when you practice another department.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium">
                        Practice another department
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Practice interviews for a different department without
                        changing your account.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handlePracticeOtherDepartmentChange(
                          !practiceOtherDepartment,
                        )
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        practiceOtherDepartment ? "bg-blue-600" : "bg-slate-700"
                      }`}
                      aria-label="Practice another department"
                      aria-pressed={practiceOtherDepartment}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          practiceOtherDepartment ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {practiceOtherDepartment && (
                  <div className="mt-4 rounded-xl border border-purple-500/30 bg-purple-500/5 p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 text-purple-400">
                        <Brain size={18} />
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-medium text-purple-300">
                          Practice Department
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Select the department you want to practice.
                        </p>

                        <select
                          value={department}
                          onChange={(e) =>
                            handlePracticeDepartmentChange(e.target.value)
                          }
                          className="mt-4 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-purple-500"
                        >
                          <option value="">Select department</option>

                          {Object.entries(INTERVIEW_DEPARTMENTS)
                            .filter(([key]) => key !== accountDepartment)
                            .map(([key, config]) => (
                              <option key={key} value={key}>
                                {config.label}
                              </option>
                            ))}
                        </select>

                        {department && department !== accountDepartment && (
                          <div className="mt-4 flex items-center gap-2 rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2">
                            <span className="text-purple-400">✓</span>

                            <span className="text-xs text-purple-300">
                              Practicing{" "}
                              {getDepartmentConfig(department)?.label ||
                                department}{" "}
                              for this interview
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="role"
                  className="mb-2 block text-sm font-medium"
                >
                  Job role
                </label>

                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  {availableRoles.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="experience"
                  className="mb-2 block text-sm font-medium"
                >
                  Experience
                </label>

                <select
                  id="experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  {["Fresher", "1 Year", "2 Years", "3 Years", "5+ Years"].map(
                    (item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ),
                  )}
                </select>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="difficulty"
                  className="mb-2 block text-sm font-medium"
                >
                  Difficulty
                </label>

                <select
                  id="difficulty"
                  value={effectiveDifficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  disabled={isPracticeMode}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="Easy">Easy</option>

                  <option value="Medium">Medium</option>

                  <option value="Hard">Hard</option>
                </select>
              </div>

              {!isPracticeMode && (
                <div className="mt-6">
                  <label
                    htmlFor="questionCount"
                    className="mb-2 block text-sm font-medium"
                  >
                    Number of questions
                  </label>

                  <select
                    id="questionCount"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                  >
                    <option value={5}>5 Questions</option>

                    <option value={7}>7 Questions</option>

                    <option value={10}>10 Questions</option>
                  </select>
                </div>
              )}

              <div className="mt-6">
                <p className="mb-3 text-sm font-medium">
                  {isPracticeMode ? "Practice topic" : "Interview topics"}
                </p>

                {isPracticeMode ? (
                  <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4">
                    <div className="flex items-center gap-3">
                      <Brain size={20} className="text-purple-400" />

                      <div>
                        <p className="font-medium text-purple-300">
                          {practiceTopic}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          5 focused questions.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {availableTopics.map((topic) => {
                      const selected = selectedTopics.includes(topic);

                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleTopic(topic)}
                          className={`rounded-lg border px-4 py-2 text-sm transition ${
                            selected
                              ? "border-blue-500 bg-blue-500/10 text-blue-400"
                              : "border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          {selected && "✓ "}

                          {topic}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
                <div className="flex items-start gap-3">
                  <Sparkles size={18} className="mt-0.5 text-purple-400" />

                  <div>
                    <p className="text-sm font-medium text-purple-300">
                      {isDifferentPracticeDepartment
                        ? "Resume personalization disabled"
                        : resumePersonalization && hasResume
                          ? "Resume AI personalization enabled"
                          : "Resume personalization unavailable"}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {isDifferentPracticeDepartment
                        ? "Your uploaded resume belongs to your account department. It will not be used to personalize an interview for another department."
                        : resumePersonalization && hasResume
                          ? "Your interview will include questions based on your resume."
                          : "Analyze your resume first for personalized questions."}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartInterview}
                disabled={generatingInterview || effectiveTopics.length === 0}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {generatingInterview ? (
                  <>
                    <Sparkles size={18} className="animate-pulse" />
                    Creating AI Interview...
                  </>
                ) : (
                  <>
                    <Play size={18} />

                    {isPracticeMode ? "Start Practice" : "Start Interview"}
                  </>
                )}
              </button>

              {generationError && (
                <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
                  {generationError}
                </div>
              )}
            </div>

            <InterviewSummary
              department={department}
              accountDepartment={accountDepartment}
              practiceOtherDepartment={practiceOtherDepartment}
              role={role}
              experience={experience}
              difficulty={effectiveDifficulty}
              topics={effectiveTopics}
              questionCount={isPracticeMode ? 5 : questionCount}
              isPracticeMode={isPracticeMode}
              practiceTopic={practiceTopic}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
