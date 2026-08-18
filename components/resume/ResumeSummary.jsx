import { Brain, Target } from "lucide-react";

export default function ResumeSummary({ analysis, getScoreColor }) {
  const score = Number(analysis.overallScore) || 0;

  const safeScore = Math.min(Math.max(score, 0), 100);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
            <Brain size={25} />
          </div>

          <div className="min-w-0">
            <p className="text-sm text-blue-400">Resume analyzed</p>

            <h2 className="mt-1 text-2xl font-bold">
              {analysis.candidateName || "Candidate"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {analysis.currentRole || "Frontend Developer"}

              {analysis.experience ? ` · ${analysis.experience}` : ""}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-white/5 bg-slate-950 p-5">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            AI Summary
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            {analysis.summary || "No summary was generated."}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">
        <div className="flex items-center gap-2 text-blue-400">
          <Target size={18} />

          <p className="text-sm font-medium">Resume Score</p>
        </div>

        <div className="mt-5 flex items-end gap-2">
          <span className={`text-6xl font-bold ${getScoreColor(safeScore)}`}>
            {safeScore}
          </span>

          <span className="mb-2 text-xl text-slate-500">/100</span>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-blue-500 transition-all"
            style={{
              width: `${safeScore}%`,
            }}
          />
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Based on resume structure, skills, experience and ATS compatibility.
        </p>
      </section>
    </div>
  );
}
