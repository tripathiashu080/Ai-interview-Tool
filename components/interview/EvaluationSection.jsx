"use client";

export default function EvaluationSection({ title, items, type }) {
  const success = type === "success";

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
      <h3
        className={
          success ? "font-medium text-green-400" : "font-medium text-yellow-400"
        }
      >
        {title}
      </h3>

      <ul className="mt-3 space-y-2">
        {Array.isArray(items) &&
          items.map((item, index) => (
            <li
              key={index}
              className="flex gap-2 text-sm leading-6 text-slate-400"
            >
              <span>{success ? "✓" : "⚠"}</span>

              {item}
            </li>
          ))}
      </ul>
    </div>
  );
}
