export default function SettingsMessage({
  error,
  saved,
}) {
  return (
    <>
      {error && (
        <div className="mb-6 rounded-lg border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {saved && (
        <div className="mb-6 rounded-lg border border-green-900 bg-green-950/40 px-4 py-3 text-sm text-green-400">
          ✓ Settings saved successfully.
        </div>
      )}
    </>
  );
}