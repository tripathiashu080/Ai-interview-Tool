"use client";

export default function TopicPerformance({
  topicScores,
}) {
  if (!topicScores?.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-sm text-slate-500">
          No topic scores available.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {topicScores.map((item) => (
        <TopicScore
          key={item.topic}
          topic={item.topic}
          score={item.score}
        />
      ))}
    </div>
  );
}

function TopicScore({
  topic,
  score,
}) {
  const safeScore = Math.min(
    Math.max(Number(score) || 0, 0),
    10
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

      <div className="flex items-center justify-between">

        <span className="font-medium">
          {topic}
        </span>

        <span className="font-semibold text-blue-400">
          {safeScore}/10
        </span>

      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{
            width: `${safeScore * 10}%`,
          }}
        />
      </div>

    </div>
  );
}