"use client";

export default function EmptySection({
  text,
}) {
  return (
    <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <p className="text-sm text-slate-500">
        {text}
      </p>

    </div>
  );
}