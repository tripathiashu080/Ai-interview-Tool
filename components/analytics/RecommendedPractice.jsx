"use client";

import {
  ChevronRight,
} from "lucide-react";

export default function RecommendedPractice({
  improvementAreas,
  onPractice,
}) {
  if (!improvementAreas?.length) {
    return null;
  }

  const weakestTopic =
    improvementAreas[0];

  return (
    <section className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/[0.04] p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-blue-400">
            Recommended Practice
          </p>

          <h2 className="mt-2 text-lg font-semibold">
            Focus on{" "}
            {weakestTopic.topic}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            This is currently your weakest tracked
            topic with an average score of{" "}
            {weakestTopic.score}/10.
          </p>
        </div>

        <button
          type="button"
          onClick={onPractice}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500"
        >
          Practice{" "}
          {weakestTopic.topic}

          <ChevronRight size={17} />
        </button>
      </div>
    </section>
  );
}