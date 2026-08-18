import { Award, AlertTriangle } from "lucide-react";

import TopicResult from "./TopicResult";

export default function StrengthAreas({ strengths, improvementAreas }) {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.03] p-6">
        <div className="flex items-center gap-2">
          <Award size={20} className="text-emerald-400" />

          <h2 className="font-semibold">Strong Areas</h2>
        </div>

        {strengths.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            Keep practicing to build strong technical areas.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {strengths.map((topic) => (
              <TopicResult key={topic.topic} topic={topic} positive />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.03] p-6">
        <div className="flex items-center gap-2">
          <AlertTriangle size={20} className="text-yellow-400" />

          <h2 className="font-semibold">Areas to Improve</h2>
        </div>

        {improvementAreas.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            No major weak areas detected. Great job!
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {improvementAreas.map((topic) => (
              <TopicResult key={topic.topic} topic={topic} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
