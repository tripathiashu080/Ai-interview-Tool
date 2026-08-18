import PerformanceChart from "./PerformanceChart";
import EmptyState from "./EmptyState";

export default function PerformanceSection({
  history,
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-lg font-semibold">
            Performance
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your interview score over time.
          </p>
        </div>

        <span className="rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs text-blue-400">
          {history.length}{" "}
          {history.length === 1
            ? "attempt"
            : "attempts"}
        </span>

      </div>

      {history.length === 0 ? (
        <EmptyState
          message="Complete your first interview to see performance data."
        />
      ) : (
        <PerformanceChart
          history={history}
        />
      )}

    </section>
  );
}