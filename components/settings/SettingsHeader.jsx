"use client";

export default function SettingsHeader({
  onSave,
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

      <div>

        <div className="mb-2 flex items-center gap-2 text-sm text-blue-400">

          <span>⚙️</span>

          <span>
            AI Interview Copilot
          </span>

        </div>

        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <p className="mt-2 text-slate-400">
          Customize your interview experience
          and application preferences.
        </p>

      </div>

      <button
        type="button"
        onClick={onSave}
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500"
      >
        💾 Save Changes
      </button>

    </div>
  );
}