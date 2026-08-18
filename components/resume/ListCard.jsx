import {
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

export default function ListCard({
  title,
  items,
  variant = "green",
}) {
  const isGreen =
    variant === "green";

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="flex items-center gap-3">

        {isGreen ? (
          <CheckCircle2
            size={18}
            className="text-green-400"
          />
        ) : (
          <Lightbulb
            size={18}
            className="text-yellow-400"
          />
        )}

        <h2 className="font-semibold">
          {title}
        </h2>

      </div>

      <div className="mt-5 space-y-3">

        {Array.isArray(items) &&
        items.length > 0 ? (
          items.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/5 bg-slate-950 p-4"
            >
              <p className="text-sm leading-6 text-slate-400">
                {item}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">
            No information available.
          </p>
        )}

      </div>

    </section>
  );
}