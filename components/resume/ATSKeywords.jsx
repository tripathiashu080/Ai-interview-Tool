import {
  Sparkles,
} from "lucide-react";

export default function ATSKeywords({
  keywords,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
          <Sparkles size={19} />
        </div>

        <div>

          <h2 className="font-semibold">
            ATS Keywords
          </h2>

          <p className="text-sm text-slate-500">
            Important keywords detected from
            your resume.
          </p>

        </div>

      </div>

      <div className="mt-5 flex flex-wrap gap-2">

        {Array.isArray(keywords) &&
        keywords.length > 0 ? (
          keywords.map((keyword, index) => (
            <span
              key={`${keyword}-${index}`}
              className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs text-blue-300"
            >
              {keyword}
            </span>
          ))
        ) : (
          <p className="text-sm text-slate-500">
            No ATS keywords available.
          </p>
        )}

      </div>

    </section>
  );
}