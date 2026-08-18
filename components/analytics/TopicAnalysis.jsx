import TopicRow from "./TopicRow";

export default function TopicAnalysis({
  topicPerformance,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Topic Analysis
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Your average performance across
          technical topics.
        </p>
      </div>

      {topicPerformance.length === 0 ? (
        <p className="text-sm text-slate-500">
          Topic performance will appear after
          completing interviews.
        </p>
      ) : (
        <div className="space-y-6">
          {topicPerformance.map((topic) => (
            <TopicRow
              key={topic.topic}
              topic={topic}
            />
          ))}
        </div>
      )}
    </section>
  );
}