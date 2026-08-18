"use client";

import { ArrowUpRight, Calendar, ChevronRight } from "lucide-react";

import Link from "next/link";

export default function RecentInterviews({ interviews = [] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/5">
      <div className="hidden grid-cols-[1.5fr_1fr_1fr_100px] border-b border-white/10 bg-white/[0.02] px-5 py-3 text-xs uppercase tracking-wide text-slate-600 md:grid">
        <span>Interview</span>

        <span>Difficulty</span>

        <span>Date</span>

        <span>Score</span>
      </div>

      <div className="divide-y divide-white/5">
        {interviews.map((interview, index) => (
          <InterviewRow
            key={interview.id || `${interview.completedAt}-${index}`}
            interview={interview}
          />
        ))}
      </div>
    </div>
  );
}

function InterviewRow({ interview }) {
  const score = Number(interview.overallScore || 0);

  const date = interview.completedAt
    ? new Date(interview.completedAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

  return (
    <div className="grid gap-4 px-5 py-5 md:grid-cols-[1.5fr_1fr_1fr_100px] md:items-center">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">
          {interview.role || "Technical Interview"}
        </p>

        <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
          <span>{interview.experience || "—"}</span>

          <span>•</span>

          <span>{interview.totalQuestions || 0} questions</span>
        </div>
      </div>

      <div className="flex items-center">
        <span className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1 text-xs text-slate-400">
          {interview.difficulty || "Medium"}
        </span>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Calendar size={14} />

        {date}
      </div>

      <div className="flex items-center justify-between md:justify-end">
        <span
          className={`font-semibold ${
            score >= 8
              ? "text-green-400"
              : score >= 6
                ? "text-blue-400"
                : "text-yellow-400"
          }`}
        >
          {score.toFixed(1)}
          /10
        </span>

        <Link
          href="/interview/results"
          className="ml-4 text-slate-600 transition hover:text-white"
          title="View latest result"
        >
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
