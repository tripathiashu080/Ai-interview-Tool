"use client";

import Link from "next/link";

import {
  ArrowLeft,
  Award,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";

import TopicPerformance from "./TopicPerformance";
import FeedbackList from "./FeedbackList";
import QuestionResult from "./QuestionResult";
import SectionTitle from "./SectionTitle";
import EmptySection from "./EmptySection";

export default function ResultContent({ result }) {
  const topicScores = Array.isArray(result.topicScores)
    ? result.topicScores
    : [];

  const strongestTopics = [...topicScores]
    .filter((topic) => Number(topic?.score) >= 8)
    .sort((a, b) => Number(b?.score || 0) - Number(a?.score || 0))
    .slice(0, 2);

  const weakestTopics = [...topicScores]
    .filter((topic) => Number(topic?.score) < 8)
    .sort((a, b) => Number(a?.score || 0) - Number(b?.score || 0))
    .slice(0, 2);

  const strengths = Array.isArray(result.strengths) ? result.strengths : [];

  const weaknesses = Array.isArray(result.weaknesses) ? result.weaknesses : [];

  const evaluations = Array.isArray(result.evaluations)
    ? result.evaluations
    : [];

  const topics = Array.isArray(result.topics) ? result.topics : [];

  const overallScore = Number(result.overallScore) || 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex">
        <main className="min-w-0 flex-1 p-6 md:p-10">
          <div className="mx-auto">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-white"
                >
                  <ArrowLeft size={16} />
                  Back to Dashboard
                </Link>

                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Award size={25} />
                  </div>

                  <div>
                    <h1 className="text-2xl font-bold">Interview Complete</h1>

                    <p className="mt-1 text-sm text-slate-400">
                      {result.role || "Frontend Developer"} ·{" "}
                      {result.experience || "3 Years"} ·{" "}
                      {result.difficulty || "Medium"}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/interview"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500"
              >
                Start Another Interview
                <ChevronRight size={17} />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-8">
                <p className="text-sm text-slate-400">Overall Score</p>

                <div className="mt-3 flex items-end gap-3">
                  <span className="text-6xl font-bold text-blue-400">
                    {overallScore}
                  </span>

                  <span className="mb-2 text-xl text-slate-500">/10</span>
                </div>

                <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{
                      width: `${Math.min(
                        Math.max(overallScore * 10, 0),
                        100,
                      )}%`,
                    }}
                  />
                </div>

                <p className="mt-4 text-sm text-slate-400">
                  You answered{" "}
                  <span className="font-medium text-white">
                    {result.totalQuestions || evaluations.length}
                  </span>{" "}
                  questions in this interview.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <MetricCard
                  icon={<Target size={20} />}
                  label="Questions"
                  value={result.totalQuestions || evaluations.length}
                />

                <MetricCard
                  icon={<TrendingUp size={20} />}
                  label="Score"
                  value={`${overallScore}/10`}
                />

                <MetricCard
                  icon={<Clock size={20} />}
                  label="Difficulty"
                  value={result.difficulty || "Medium"}
                />

                <MetricCard
                  icon={<Brain size={20} />}
                  label="Topics"
                  value={topics.length}
                />
              </div>
            </div>

            <section className="mt-8">
              <SectionTitle
                title="Topic Performance"
                subtitle="See how you performed across different technical areas."
              />

              <div className="mt-5">
                <TopicPerformance topicScores={topicScores} />
              </div>
            </section>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6">
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle2 size={19} />

                  <h2 className="font-semibold">Strong Areas</h2>
                </div>

                <div className="mt-5 space-y-3">
                  {strongestTopics.length > 0 ? (
                    strongestTopics.map((item) => (
                      <div
                        key={item.topic}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] p-4"
                      >
                        <span className="text-sm">{item.topic}</span>

                        <span className="font-semibold text-green-400">
                          {item.score}/10
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No strong areas recorded.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-6">
                <div className="flex items-center gap-2 text-yellow-400">
                  <XCircle size={19} />

                  <h2 className="font-semibold">Areas to Improve</h2>
                </div>

                <div className="mt-5 space-y-3">
                  {weakestTopics.length > 0 ? (
                    weakestTopics.map((item) => (
                      <div
                        key={item.topic}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] p-4"
                      >
                        <span className="text-sm">{item.topic}</span>

                        <span className="font-semibold text-yellow-400">
                          {item.score}/10
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No improvement areas recorded.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <FeedbackList
                title="What You Did Well"
                items={strengths}
                success
              />

              <FeedbackList
                title="What You Should Improve"
                items={weaknesses}
              />
            </div>

            <section className="mt-8">
              <SectionTitle
                title="Question-by-Question Review"
                subtitle="Review your answer, AI evaluation, strengths, weaknesses and better answer."
              />

              <div className="mt-5 space-y-3">
                {evaluations.length > 0 ? (
                  evaluations.map((item, index) => (
                    <QuestionResult
                      key={`${item.question}-${index}`}
                      index={index}
                      item={item}
                    />
                  ))
                ) : (
                  <EmptySection text="No question evaluations available." />
                )}
              </div>
            </section>

            <div className="mt-10 flex justify-center gap-3 pb-10">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-sm font-medium hover:bg-white/5"
              >
                View Dashboard
                <ChevronRight size={17} />
              </Link>

              <Link
                href="/interview"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium hover:bg-blue-500"
              >
                New Interview
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="text-blue-400">{icon}</div>

      <p className="mt-4 text-xs text-slate-500">{label}</p>

      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}
