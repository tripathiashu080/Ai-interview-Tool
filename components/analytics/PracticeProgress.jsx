"use client";

import { TrendingUp } from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import PracticeStat from "./PracticeStat";

export default function PracticeProgress({
  practiceProgress,
  practiceTopics,
  selectedPracticeTopic,
  setSelectedPracticeTopic,
  practiceSummary,
  practiceChartData,
}) {
  if (!practiceProgress?.length) {
    return null;
  }

  return (
    <section className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/[0.03] p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp size={19} className="text-blue-400" />

            <h2 className="text-lg font-semibold">Practice Progress</h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Track your progress across focused practice sessions.
          </p>
        </div>

        {practiceTopics?.length > 1 && (
          <div className="min-w-[180px]">
            <label
              htmlFor="practice-topic"
              className="mb-2 block text-xs text-slate-500"
            >
              Practice Topic
            </label>

            <select
              id="practice-topic"
              value={selectedPracticeTopic}
              onChange={(event) => setSelectedPracticeTopic(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-blue-500/50"
            >
              {practiceTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <PracticeStat label="Average" value={`${practiceSummary.average}/10`} />

        <PracticeStat label="Attempts" value={practiceSummary.attempts} />

        <PracticeStat
          label="Latest Practice"
          value={`${practiceSummary.latest}/10`}
        />

        <PracticeStat
          label="Improvement"
          value={
            practiceSummary.improvement > 0
              ? `+${practiceSummary.improvement}`
              : practiceSummary.improvement
          }
          valueClassName={
            practiceSummary.improvement > 0
              ? "text-emerald-400"
              : practiceSummary.improvement < 0
                ? "text-red-400"
                : "text-slate-300"
          }
        />
      </div>

      {practiceChartData?.length > 0 && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{selectedPracticeTopic}</p>

              <p className="text-xs text-slate-600">
                {practiceChartData.length} practice{" "}
                {practiceChartData.length === 1 ? "session" : "sessions"}
              </p>
            </div>

            {practiceSummary.improvement !== 0 && (
              <span
                className={
                  practiceSummary.improvement > 0
                    ? "text-xs font-medium text-emerald-400"
                    : "text-xs font-medium text-red-400"
                }
              >
                {practiceSummary.improvement > 0
                  ? "Improving"
                  : "Needs attention"}
              </span>
            )}
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={practiceChartData}
                margin={{
                  top: 10,
                  right: 20,
                  left: 0,
                  bottom: 10,
                }}
              >
                <CartesianGrid
                  stroke="rgba(148,163,184,0.08)"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  tick={{
                    fill: "#64748b",
                    fontSize: 12,
                  }}
                />

                <YAxis
                  domain={[0, 10]}
                  stroke="#64748b"
                  tick={{
                    fill: "#64748b",
                    fontSize: 12,
                  }}
                />

                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(148,163,184,0.2)",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                  formatter={(value) => [`${value}/10`, "Practice Score"]}
                  labelFormatter={(label, payload) =>
                    payload?.[0]?.payload?.date
                      ? `${label} • ${payload[0].payload.date}`
                      : label
                  }
                />

                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#3b82f6",
                  }}
                  activeDot={{
                    r: 7,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}
