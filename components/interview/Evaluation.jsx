"use client";

import { Brain, Sparkles } from "lucide-react";

import ScoreItem from "./ScoreItem";
import EvaluationSection from "./EvaluationSection";

export default function Evaluation({
  evaluation,
  loading,
  error,
  isLast,
  isFollowUp,
  onNext,
}) {
  if (loading) {
    return (
      <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-6">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />

          <span className="font-medium text-blue-400">
            AI is evaluating your{" "}
            {isFollowUp ? "follow-up answer..." : "answer..."}
          </span>
        </div>

        <p className="mt-3 text-sm text-slate-400">
          Analyzing technical accuracy, concept understanding, depth and
          communication.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/5 p-6">
        <p className="font-medium text-red-400">Evaluation failed</p>

        <p className="mt-2 text-sm leading-6 text-slate-400">{error}</p>
      </div>
    );
  }

  if (!evaluation) {
    return null;
  }

  const aiFollowUp =
    typeof evaluation.followUpQuestion === "string"
      ? evaluation.followUpQuestion.trim()
      : "";

  const hasFollowUp = !isFollowUp && Boolean(aiFollowUp);

  return (
    <div className="mt-6 space-y-5">
      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">
              {isFollowUp ? "Follow-up AI Score" : "AI Score"}
            </p>

            <p className="mt-1 text-4xl font-bold text-blue-400">
              {evaluation.score}

              <span className="text-lg text-slate-500">/10</span>
            </p>
          </div>

          <Sparkles size={28} className="text-blue-500" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <ScoreItem
          label="Technical Accuracy"
          score={evaluation.technicalAccuracy}
        />

        <ScoreItem
          label="Concept Understanding"
          score={evaluation.conceptUnderstanding}
        />

        <ScoreItem label="Depth" score={evaluation.depth} />

        <ScoreItem label="Communication" score={evaluation.communication} />
      </div>

      <EvaluationSection
        title="Strengths"
        items={evaluation.strengths}
        type="success"
      />

      <EvaluationSection
        title="Needs Improvement"
        items={evaluation.weaknesses}
        type="warning"
      />

      <div className="rounded-xl border border-white/10 bg-slate-900 p-5">
        <h3 className="font-medium">Better Answer</h3>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          {evaluation.betterAnswer}
        </p>
      </div>

      {hasFollowUp && (
        <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
          <div className="flex items-center gap-2 text-purple-400">
            <Brain size={18} />

            <span className="font-medium">AI Follow-up Question</span>
          </div>

          <p className="mt-3 leading-7 text-white">{aiFollowUp}</p>
        </div>
      )}

      {isFollowUp && (
        <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
          <div className="flex items-center gap-2 text-purple-400">
            <Sparkles size={18} />

            <span className="font-medium">Follow-up evaluated</span>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Your follow-up answer has been evaluated.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={onNext}
        className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
      >
        {isFollowUp
          ? isLast
            ? "Finish Interview"
            : "Next Question"
          : hasFollowUp
            ? "Answer Follow-up"
            : isLast
              ? "Finish Interview"
              : "Next Question"}
      </button>
    </div>
  );
}
