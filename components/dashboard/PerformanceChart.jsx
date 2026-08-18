export default function PerformanceChart({ history }) {
  const reversed = [...history].reverse().slice(-10);

  const maxScore = 10;

  return (
    <div className="mt-8">
      <div className="relative h-64">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[10, 8, 6, 4, 2, 0].map((value) => (
            <div key={value} className="flex items-center gap-3">
              <span className="w-5 text-xs text-slate-600">{value}</span>

              <div className="h-px flex-1 bg-white/5" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 ml-8 flex items-end gap-4 px-4 pb-6 pt-2">
          {reversed.map((interview, index) => {
            const score = Number(interview?.overallScore || 0);

            const height = Math.max((score / maxScore) * 100, 3);

            return (
              <div
                key={interview?.id || index}
                className="flex h-full flex-1 flex-col items-center justify-end"
              >
                <span className="mb-2 text-xs font-medium text-blue-400">
                  {score}
                </span>

                <div
                  className="w-full max-w-12 rounded-t-lg bg-blue-500 transition-all"
                  style={{
                    height: `${height}%`,
                  }}
                />

                <span className="mt-2 text-xs text-slate-600">
                  #{index + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
