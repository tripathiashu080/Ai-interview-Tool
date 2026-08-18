"use client";

import { Layers } from "lucide-react";

import { getDepartmentConfig } from "@/lib/interviewConfig";

export default function InterviewSummary({
  department,
  accountDepartment,
  practiceOtherDepartment,
  role,
  experience,
  difficulty,
  topics,
  questionCount,
  isPracticeMode,
  practiceTopic,
}) {
  const config = getDepartmentConfig(department);

  const accountConfig = getDepartmentConfig(accountDepartment);

  return (
    <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
        {config?.icon || "💼"}
      </div>

      <h2 className="text-lg font-semibold">
        {isPracticeMode ? "Practice summary" : "Interview summary"}
      </h2>

      <div className="mt-6 space-y-5">
        <SummaryItem
          icon={<Layers size={18} />}
          label="Department"
          value={config?.label || department}
        />

        {practiceOtherDepartment && department !== accountDepartment && (
          <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-purple-400">
              Other Department Practice
            </p>

            <p className="mt-2 text-xs text-slate-400">Account department</p>

            <p className="mt-1 text-sm font-medium text-white">
              {accountConfig?.label || accountDepartment}
            </p>

            <p className="mt-3 text-xs text-slate-400">Practicing</p>

            <p className="mt-1 text-sm font-medium text-purple-300">
              {config?.label || department}
            </p>
          </div>
        )}

        <SummaryItem label="Role" value={role} />

        <SummaryItem label="Experience" value={experience} />

        <SummaryItem label="Difficulty" value={difficulty} />

        <SummaryItem
          label="Questions"
          value={isPracticeMode ? 5 : questionCount}
        />
      </div>

      <div className="my-6 h-px bg-white/10" />

      <p className="mb-3 text-sm text-slate-400">
        {isPracticeMode ? "Practice Topic" : "Topics"}
      </p>

      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <span
            key={topic}
            className="rounded-md bg-blue-500/10 px-3 py-1 text-xs text-blue-400"
          >
            {topic}
          </span>
        ))}
      </div>

      {isPracticeMode && practiceTopic && (
        <p className="mt-4 text-xs leading-5 text-slate-500">
          This session contains 5 focused questions about {practiceTopic}.
        </p>
      )}
    </div>
  );
}

function SummaryItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      {icon && <div className="mt-0.5 text-blue-400">{icon}</div>}

      <div>
        <p className="text-xs text-slate-500">{label}</p>

        <p className="mt-1 text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
}
