"use client";

import { useState } from "react";

import { CheckCircle2, ChevronDown, ChevronRight, XCircle } from "lucide-react";

import MiniScore from "./MiniScore";

export default function QuestionResult({ index, item }) {
  const [isOpen, setIsOpen] = useState(false);

  const score = Number(item?.score) || 0;

  const safeScore = Math.min(Math.max(score, 0), 10);

  const scoreColor =
    safeScore >= 8
      ? "text-green-400"
      : safeScore >= 6
        ? "text-yellow-400"
        : "text-red-400";

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition ${
        isOpen
          ? "border-blue-500/30 bg-blue-500/[0.03]"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/[0.03]"
      >
        <div className="flex min-w-0 items-center gap-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold ${
              isOpen
                ? "bg-blue-500/10 text-blue-400"
                : "bg-white/5 text-slate-400"
            }`}
          >
            {index + 1}
          </div>

          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-medium text-blue-400">
                {item?.topic || "General"}
              </span>
            </div>

            <p
              className={`text-sm font-medium ${
                isOpen ? "text-white" : "text-slate-200"
              }`}
            >
              {item?.question || "Question unavailable"}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <span className={`font-semibold ${scoreColor}`}>{safeScore}/10</span>

          {isOpen ? (
            <ChevronDown size={19} className="text-blue-400" />
          ) : (
            <ChevronRight size={19} className="text-slate-500" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-white/10 p-5">
          <div className="rounded-xl border border-blue-500/10 bg-blue-500/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Question Score
                </p>

                <p className={`mt-1 text-2xl font-bold ${scoreColor}`}>
                  {safeScore}/10
                </p>
              </div>

              <div className="h-12 w-12 rounded-full border-4 border-blue-500/20 p-1">
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    clipPath: `inset(${100 - safeScore * 10}% 0 0 0)`,
                  }}
                />
              </div>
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

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Your Answer
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-950 p-4">
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-400">
                {item?.answer || "No answer recorded."}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Better Answer
            </p>

            <div className="mt-2 rounded-xl border border-blue-500/10 bg-blue-500/5 p-4">
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-400">
                {item?.betterAnswer || "No better answer available."}
              </p>
            </div>
          </div>

          {(item?.technicalAccuracy !== undefined ||
            item?.conceptUnderstanding !== undefined ||
            item?.depth !== undefined ||
            item?.communication !== undefined) && (
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Detailed Evaluation
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <MiniScore
                  label="Technical Accuracy"
                  score={item?.technicalAccuracy}
                />

                <MiniScore
                  label="Concept Understanding"
                  score={item?.conceptUnderstanding}
                />

                <MiniScore label="Depth" score={item?.depth} />

                <MiniScore label="Communication" score={item?.communication} />
              </div>
            </div>
          )}

          {Array.isArray(item?.strengths) && item.strengths.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-400" />

                <p className="text-sm font-semibold text-green-400">
                  What You Did Well
                </p>
              </div>

              <div className="space-y-2">
                {item.strengths.map((strength, strengthIndex) => (
                  <div
                    key={strengthIndex}
                    className="rounded-xl border border-green-500/10 bg-green-500/5 p-4"
                  >
                    <p className="text-sm leading-6 text-slate-400">
                      {strength}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(item?.weaknesses) && item.weaknesses.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2">
                <XCircle size={17} className="text-yellow-400" />

                <p className="text-sm font-semibold text-yellow-400">
                  What You Can Improve
                </p>
              </div>

              <div className="space-y-2">
                {item.weaknesses.map((weakness, weaknessIndex) => (
                  <div
                    key={weaknessIndex}
                    className="rounded-xl border border-yellow-500/10 bg-yellow-500/5 p-4"
                  >
                    <p className="text-sm leading-6 text-slate-400">
                      {weakness}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item?.feedback && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                AI Feedback
              </p>

              <div className="mt-2 rounded-xl border border-white/10 bg-slate-950 p-4">
                <p className="text-sm leading-7 text-slate-400">
                  {item.feedback}
                </p>
              </div>
            </div>
          )}

          {item?.followUpQuestion && (
            <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
              <p className="text-sm font-semibold text-purple-400">
                AI Follow-up Question
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                {item.followUpQuestion}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
