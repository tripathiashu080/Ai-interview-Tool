"use client";

export default function SettingsActions({
  onReset,
  onSave,
}) {
  return (
    <div className="mt-8 flex justify-end gap-3">

      <button
        type="button"
        onClick={onReset}
        className="rounded-lg border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:bg-slate-900"
      >
        Reset
      </button>

      <button
        type="button"
        onClick={onSave}
        className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-500"
      >
        💾 Save Changes
      </button>

    </div>
  );
}