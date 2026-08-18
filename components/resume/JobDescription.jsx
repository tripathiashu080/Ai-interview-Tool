import {
  Target,
} from "lucide-react";

export default function JobDescription({
  value,
  onChange,
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
          <Target size={20} />
        </div>

        <div>

          <h2 className="font-semibold">
            Job Description
          </h2>

          <p className="text-xs text-slate-500">
            Optional
          </p>

        </div>

      </div>

      <p className="mt-5 text-sm leading-6 text-slate-500">
        Paste a job description to get
        role-specific ATS matching and
        missing-skill recommendations.
      </p>

      <textarea
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder="Paste the job description here..."
        rows={10}
        className="mt-5 w-full resize-none rounded-xl border border-white/10 bg-slate-950 p-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
      />

    </section>
  );
}