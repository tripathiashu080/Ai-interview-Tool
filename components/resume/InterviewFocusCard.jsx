export default function InterviewFocusCard({
  title,
  items,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950 p-5">

      <h3 className="text-sm font-medium">
        {title}
      </h3>

      <div className="mt-4 space-y-2">

        {Array.isArray(items) &&
        items.length > 0 ? (
          items.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 text-sm text-slate-400"
            >
              {item}
            </div>
          ))
        ) : (
          <p className="text-xs text-slate-600">
            No information available.
          </p>
        )}

      </div>

    </div>
  );
}