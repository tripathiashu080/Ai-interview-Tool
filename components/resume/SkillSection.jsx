import {
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function SkillSection({
  title,
  items,
  variant,
}) {
  const isGreen =
    variant === "green";

  const styles = isGreen
    ? "border-green-500/10 bg-green-500/5"
    : "border-yellow-500/10 bg-yellow-500/5";

  return (
    <section
      className={`rounded-2xl border p-6 ${styles}`}
    >

      <div className="flex items-center gap-3">

        {isGreen ? (
          <CheckCircle2
            size={18}
            className="text-green-400"
          />
        ) : (
          <XCircle
            size={18}
            className="text-yellow-400"
          />
        )}

        <h2 className="font-semibold">
          {title}
        </h2>

      </div>

      <div className="mt-5 flex flex-wrap gap-2">

        {Array.isArray(items) &&
        items.length > 0 ? (
          items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-slate-300"
            >
              {item}
            </span>
          ))
        ) : (
          <p className="text-sm text-slate-500">
            No skills available.
          </p>
        )}

      </div>

    </section>
  );
}