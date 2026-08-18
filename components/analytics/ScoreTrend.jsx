"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function ScoreTrend({ chartData }) {
  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Score Trend</h2>

        <p className="mt-1 text-sm text-slate-500">
          Track how your interview performance changes over time.
        </p>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 10,
            }}
          >
            <CartesianGrid stroke="rgba(148,163,184,0.08)" vertical={false} />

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
              formatter={(value) => [`${value}/10`, "Score"]}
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
    </section>
  );
}
