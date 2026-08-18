import Link from "next/link";

import { Clock, ChevronRight } from "lucide-react";

import {
  formatDate,
  getScore,
  getQuestionCount,
  isPracticeInterview,
  getInterviewRole,
  getInterviewExperience,
  getInterviewDifficulty,
} from "@/lib/analyticsUtils";

export default function InterviewHistory({ history }) {
  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={19} className="text-blue-400" />

          <div>
            <h2 className="font-semibold">Interview History</h2>

            <p className="mt-1 text-xs text-slate-600">
              Click any interview to open its detailed result.
            </p>
          </div>
        </div>

        <Link
          href="/interviews"
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          View All
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-xs text-slate-500">
              <th className="pb-3">Role</th>

              <th className="pb-3">Difficulty</th>

              <th className="pb-3">Questions</th>

              <th className="pb-3">Score</th>

              <th className="pb-3">Date</th>

              <th className="pb-3 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {history.map((interview) => {
              const score = getScore(interview);

              const isPractice = isPracticeInterview(interview);

              return (
                <tr
                  key={interview.id}
                  className="border-b border-white/5 last:border-0 transition hover:bg-white/[0.03]"
                >
                  <td className="py-4">
                    <Link
                      href={`/interview/results?id=${encodeURIComponent(
                        interview.id,
                      )}`}
                      className="group block"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-white group-hover:text-blue-400">
                          {getInterviewRole(interview)}
                        </p>

                        {isPractice && (
                          <span className="rounded-md bg-purple-500/10 px-2 py-0.5 text-[10px] text-purple-400">
                            Practice
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-slate-600">
                        {isPractice
                          ? interview.practiceTopic || "Practice"
                          : getInterviewExperience(interview)}
                      </p>
                    </Link>
                  </td>

                  <td className="py-4 text-slate-400">
                    {getInterviewDifficulty(interview)}
                  </td>

                  <td className="py-4 text-slate-400">
                    {getQuestionCount(interview)}
                  </td>

                  <td className="py-4 font-semibold text-blue-400">
                    {score.toFixed(1)}
                    /10
                  </td>

                  <td className="py-4 text-slate-500">
                    {formatDate(interview.completedAt)}
                  </td>

                  <td className="py-4 text-right">
                    <Link
                      href={`/interview/results?id=${encodeURIComponent(
                        interview.id,
                      )}`}
                      className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300"
                    >
                      View
                      <ChevronRight size={15} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
