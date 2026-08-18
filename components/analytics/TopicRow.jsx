export default function TopicRow({
  topic,
}) {
  const percentage = Math.min(
    Math.max(topic.score * 10, 0),
    100
  );

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="font-medium">
            {topic.topic}
          </p>

          <p className="text-xs text-slate-600">
            {topic.attempts}{" "}
            {topic.attempts === 1
              ? "attempt"
              : "attempts"}
          </p>
        </div>

        <span className="font-semibold text-blue-400">
          {topic.score}/10
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}