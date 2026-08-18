"use client";

import { useRouter } from "next/navigation";

import InterviewRow from "./InterviewRow";

export default function RecentInterviews({
  history,
}) {
  const router = useRouter();

  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-lg font-semibold">
            Recent Interviews
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your latest interview attempts.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() =>
              router.push(
                "/interview/results"
              )
            }
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            View Latest
          </button>
        )}

      </div>

      {history.length === 0 ? (
        <div className="py-12 text-center">

          <p className="text-slate-500">
            No interviews completed yet.
          </p>

          <button
            type="button"
            onClick={() =>
              router.push("/interview")
            }
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
          >
            Start Your First Interview
          </button>

        </div>
      ) : (
        <div className="mt-5 space-y-3">

          {history
            .slice(0, 5)
            .map((interview) => (
              <InterviewRow
                key={interview.id}
                interview={interview}
              />
            ))}

        </div>
      )}

    </section>
  );
}