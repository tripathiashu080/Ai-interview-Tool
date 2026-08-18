"use client";

import {
  Brain,
} from "lucide-react";

export default function InterviewsHeader({
  onStart,
}) {
  return (
    <header className="flex md:mt-0 mt-12 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

      <div>

        <div className="flex items-center gap-2 text-blue-500">

          <Brain size={18} />

          <span className="text-sm font-medium">
            AI Interview Copilot
          </span>

        </div>

        <h1 className="mt-2 text-3xl font-bold">
          Interviews
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Review your previous interviews
          and track your progress.
        </p>

      </div>

      <button
        type="button"
        onClick={onStart}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium transition hover:bg-blue-500"
      >
        <Brain size={17} />

        Start New Interview
      </button>

    </header>
  );
}