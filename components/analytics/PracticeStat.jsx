export default function PracticeStat({
  label,
  value,
  valueClassName = "text-white",
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-slate-950/50 p-4">
      <p className="text-xs text-slate-600">
        {label}
      </p>

      <p
        className={`mt-1 text-lg font-semibold ${valueClassName}`}
      >
        {value}
      </p>
    </div>
  );
}