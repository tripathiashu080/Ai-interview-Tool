"use client";

export default function FeedbackList({ title, items, success = false }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h2
        className={
          success
            ? "font-semibold text-green-400"
            : "font-semibold text-yellow-400"
        }
      >
        {title}
      </h2>

      <div className="mt-5 space-y-3">
        {items?.length > 0 ? (
          items.map((item, index) => (
            <div
              key={index}
              className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <span className={success ? "text-green-400" : "text-yellow-400"}>
                {success ? "✓" : "!"}
              </span>

              <p className="text-sm leading-6 text-slate-400">{item}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">No feedback available.</p>
        )}
      </div>
    </div>
  );
}
