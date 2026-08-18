import Link from "next/link";

import {
  Brain,
  ChevronRight,
} from "lucide-react";

export default function EmptyAnalytics() {
  return (
    <div className="flex min-h-[500px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10">
          <Brain
            size={26}
            className="text-blue-400"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold">
          No analytics available yet
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Complete your first AI interview to
          generate performance analytics,
          topic insights, and score trends.
        </p>

        <Link
          href="/interview"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500"
        >
          Start Interview

          <ChevronRight size={17} />
        </Link>
      </div>
    </div>
  );
}