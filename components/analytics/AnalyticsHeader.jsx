import Link from "next/link";
import {
  ArrowUpRight,
  Brain,
} from "lucide-react";

export default function AnalyticsHeader({
  latestInterview,
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="flex items-center gap-2 text-blue-500">
          <Brain size={18} />

          <span className="text-sm">
            AI Interview Copilot
          </span>
        </div>

        <h1 className="mt-2 text-3xl font-bold">
          Analytics
        </h1>

        <p className="mt-2 max-w-2xl text-slate-400">
          Understand your interview performance,
          strengths, and areas that need more
          practice.
        </p>
      </div>

      {latestInterview && (
        <Link
          href={`/interview/results?id=${encodeURIComponent(
            latestInterview.id
          )}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-500/30 hover:bg-white/5 hover:text-white"
        >
          View Latest Result

          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}