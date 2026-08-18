"use client";

import { CalendarDays, ChevronRight, FileText } from "lucide-react";

export default function InterviewRow({
  interview,
  questionCount,
  score,
  scoreClass,
  date,
  onView,
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-white/10 px-5 py-5 transition last:border-b-0 hover:bg-white/[0.02] lg:flex-row lg:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
          <FileText size={19} />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-white">
            {interview?.role || "Frontend Developer"}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{interview?.experience || "—"}</span>

            <span>•</span>

            <span>{interview?.difficulty || "—"}</span>

            <span>•</span>

            <span className="inline-flex items-center gap-1">
              <CalendarDays size={12} />

              {date}
            </span>
          </div>
        </div>
      </div>

      <div className="min-w-[90px]">
        <p className="text-xs text-slate-500">Questions</p>

        <p className="mt-1 text-sm font-medium text-white">{questionCount}</p>
      </div>


      <div className="min-w-[90px]">
        <p className="text-xs text-slate-500">Score</p>

        <p className={`mt-1 text-sm font-semibold ${scoreClass}`}>
          {score.toFixed(1)}/10
        </p>
      </div>

      <button
        type="button"
        onClick={onView}
        className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-500/10 hover:text-blue-300"
      >
        View
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
