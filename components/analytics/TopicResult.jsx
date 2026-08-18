export default function TopicResult({
  topic,
  positive = false,
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] p-4">
      <div>
        <p className="font-medium">
          {topic.topic}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Average score: {topic.score}/10
        </p>
      </div>

      <span
        className={
          positive
            ? "font-semibold text-emerald-400"
            : "font-semibold text-yellow-400"
        }
      >
        {topic.score}/10
      </span>
    </div>
  );
}