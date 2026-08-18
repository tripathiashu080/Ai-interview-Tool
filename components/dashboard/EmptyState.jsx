export default function EmptyState({
  message,
}) {
  return (
    <div className="flex h-64 items-center justify-center text-center">
      <p className="max-w-sm text-sm text-slate-500">
        {message}
      </p>
    </div>
  );
}