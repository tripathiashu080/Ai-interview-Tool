"use client";

export default function DataHistory({
  onReset,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-800 bg-[#0b1120] p-6">

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-lg font-semibold">
            Data & History
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage your locally stored interview
            preferences and history.
          </p>

        </div>

        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-red-500 hover:text-red-400"
        >
          Reset Preferences
        </button>

      </div>

    </section>
  );
}