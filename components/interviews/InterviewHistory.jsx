import { Clock3, Search } from "lucide-react";

import InterviewRow from "./InterviewRow";

export default function InterviewHistory({
  filteredHistory,
  formatDate,
  getScoreClass,
  onView,
  onClearFilters,
}) {
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <div>
          <h2 className="text-lg font-semibold">Interview History</h2>

          <p className="mt-1 text-sm text-slate-500">
            {filteredHistory.length}{" "}
            {filteredHistory.length === 1 ? "interview" : "interviews"} found
          </p>
        </div>

        <Clock3 size={20} className="text-blue-500" />
      </div>

      {filteredHistory.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <Search size={28} className="mx-auto text-slate-600" />

          <p className="mt-4 text-sm text-slate-400">
            No interviews match your search.
          </p>

          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 text-sm text-blue-400 hover:text-blue-300"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div>
          {filteredHistory.map((interview, index) => {
            const questionCount =
              Number(interview?.totalQuestions) ||
              (Array.isArray(interview?.evaluations)
                ? interview.evaluations.length
                : 0);

            const score = Number(interview?.overallScore || 0);

            return (
              <InterviewRow
                key={interview?.id || `${interview?.completedAt}-${index}`}
                interview={interview}
                questionCount={questionCount}
                score={score}
                scoreClass={getScoreClass(score)}
                date={formatDate(interview?.completedAt)}
                onView={() => onView(interview)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
