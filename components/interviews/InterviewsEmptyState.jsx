"use client";

import {
  Brain,
  Play,
} from "lucide-react";

export default function InterviewsEmptyState({
  onStart,
}) {
  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center">

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">

        <Brain size={26} />

      </div>

      <h2 className="mt-5 text-xl font-semibold">
        No interviews yet
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
        Start your first AI technical
        interview to see your interview
        history, scores and performance
        here.
      </p>

      <button
        type="button"
        onClick={onStart}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-3 md:px-5 py-3 text-sm font-medium transition hover:bg-blue-500"
      >
        <Play size={17} />

        Start New Interview
      </button>

    </div>
  );
}