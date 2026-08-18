"use client";

export default function MiniScore({ label, score }) {
  const safeScore = Math.min(Math.max(Number(score) || 0, 0), 10);

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{label}</span>

        <span className="text-sm font-semibold text-blue-400">
          {safeScore}/10
        </span>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-blue-500"
          style={{
            width: `${safeScore * 10}%`,
          }}
        />
      </div>
    </div>
  );
}
