import {
  Lightbulb,
} from "lucide-react";

export default function Recommendations({
  recommendations,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
          <Lightbulb size={19} />
        </div>

        <div>

          <h2 className="font-semibold">
            AI Recommendations
          </h2>

          <p className="text-sm text-slate-500">
            Actionable improvements for your
            resume.
          </p>

        </div>

      </div>

      <div className="mt-5 space-y-3">

        {Array.isArray(recommendations) &&
        recommendations.length > 0 ? (
          recommendations.map(
            (recommendation, index) => (
              <div
                key={index}
                className="flex gap-3 rounded-xl border border-white/5 bg-slate-950/50 p-4"
              >

                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-xs text-purple-400">
                  {index + 1}
                </span>

                <p className="text-sm leading-6 text-slate-400">
                  {recommendation}
                </p>

              </div>
            )
          )
        ) : (
          <p className="text-sm text-slate-500">
            No recommendations available.
          </p>
        )}

      </div>

    </section>
  );
}