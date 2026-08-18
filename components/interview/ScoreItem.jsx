"use client";

export default function ScoreItem({ label, score }) {
  const safeScore = Math.min(Math.max(Number(score) || 0, 0), 10);

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-400">{label}</span>

        <span className="font-semibold">{safeScore}/10</span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${safeScore * 10}%`,
          }}
        />
      </div>
    </div>
  );
}
