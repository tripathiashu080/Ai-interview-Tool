"use client";

import { useRouter } from "next/navigation";

export default function InterviewRow({
  interview,
}) {
  const router = useRouter();

  const score = Number(
    interview?.overallScore || 0
  );

  const date = interview?.completedAt
    ? new Date(
        interview.completedAt
      ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Unknown date";

  function handleViewResult() {
    if (!interview?.id) {
      return;
    }

    router.push(
      `/interview/results?id=${encodeURIComponent(
        interview.id
      )}`
    );
  }

  return (
    <button
      type="button"
      onClick={handleViewResult}
      className="group flex w-full items-center justify-between rounded-xl border border-white/5 bg-slate-900/50 p-4 text-left transition hover:border-blue-500/30 hover:bg-slate-900"
    >
      <div className="min-w-0">

        <p className="font-medium group-hover:text-blue-400">
          {interview?.role ||
            "Frontend Developer"}
        </p>

        <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">

          <span>
            {interview?.experience || "—"}
          </span>

          <span>•</span>

          <span>
            {interview?.difficulty || "—"}
          </span>

          <span>•</span>

          <span>{date}</span>

        </div>

        {Array.isArray(
          interview?.topics
        ) &&
          interview.topics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">

              {interview.topics
                .slice(0, 4)
                .map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md bg-blue-500/10 px-2 py-1 text-[11px] text-blue-400"
                  >
                    {topic}
                  </span>
                ))}

            </div>
          )}

      </div>

      <div className="ml-4 flex shrink-0 items-center gap-4">

        <div className="text-right">

          <p className="text-lg font-bold text-blue-400">
            {score}/10
          </p>

          <p className="text-xs text-slate-500">
            {interview?.totalQuestions ||
              0}{" "}
            questions
          </p>

        </div>

        <span className="text-slate-600 transition group-hover:translate-x-1 group-hover:text-blue-400">
          →
        </span>

      </div>
    </button>
  );
}