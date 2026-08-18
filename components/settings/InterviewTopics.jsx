"use client";

export default function InterviewTopics({
  settings,
  departmentConfig,
  toggleTopic,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-800 bg-[#0b1120] p-6">

      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/10 text-xl">
          📚
        </div>

        <div>

          <h2 className="text-lg font-semibold">
            Interview Topics
          </h2>

          <p className="text-sm text-slate-500">
            Select the technical areas you
            want to practice.
          </p>

        </div>

      </div>

      <div className="flex flex-wrap gap-3">

        {departmentConfig.topics.map(
          (topic) => {
            const selected =
              settings.topics.includes(
                topic
              );

            return (
              <button
                key={topic}
                type="button"
                onClick={() =>
                  toggleTopic(topic)
                }
                className={`rounded-lg border px-4 py-2 text-sm transition ${
                  selected
                    ? "border-blue-500 bg-blue-600/10 text-blue-400"
                    : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
                }`}
              >
                {selected && "✓ "}
                {topic}
              </button>
            );
          }
        )}

      </div>

      <div className="mt-6 rounded-lg border border-blue-900/50 bg-blue-950/20 px-4 py-3">

        <div className="flex gap-3">

          <span className="text-blue-400">
            ✨
          </span>

          <p className="text-sm text-slate-400">

            Your selected topics will be used
            by the AI interviewer when generating
            questions for your{" "}

            <span className="font-medium text-blue-400">
              {departmentConfig.label}
            </span>{" "}
            interviews.

          </p>

        </div>

      </div>

    </section>
  );
}