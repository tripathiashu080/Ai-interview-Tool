import EmptyState from "./EmptyState";

export default function TopicPerformance({
  topicPerformance,
  strongestTopic,
  needsPractice,
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h2 className="text-lg font-semibold">Topic Performance</h2>

      <p className="mt-1 text-sm text-slate-500">
        Your strongest technical areas.
      </p>

      {topicPerformance.length === 0 ? (
        <EmptyState message="Complete an interview to see topic performance." />
      ) : (
        <>
          <div className="mt-6 space-y-5">
            {topicPerformance.map((item) => (
              <div key={item.topic}>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm">{item.topic}</span>

                  <span className="text-sm font-medium text-blue-400">
                    {item.score}/10
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{
                      width: `${Math.min(Math.max(item.score * 10, 0), 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {strongestTopic && (
            <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
              <p className="text-xs text-green-400">Strongest Topic</p>

              <p className="mt-1 font-semibold">{strongestTopic.topic}</p>

              <p className="mt-1 text-sm text-slate-500">
                Average score: {strongestTopic.score}/10
              </p>
            </div>
          )}

          {needsPractice && needsPractice.topic !== strongestTopic?.topic && (
            <div className="mt-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
              <p className="text-xs text-yellow-400">Needs Practice</p>

              <p className="mt-1 font-semibold">{needsPractice.topic}</p>

              <p className="mt-1 text-sm text-slate-500">
                Average score: {needsPractice.score}/10
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
