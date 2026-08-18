"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/components/AuthProvider";
import { getInterviewHistory } from "@/lib/interviewStorage";

import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";
import PerformanceSection from "./PerformanceSection";
import TopicPerformance from "./TopicPerformance";
import RecentInterviews from "./RecentInterviews";

export default function DashboardPage() {
  const router = useRouter();

  const { user, loading: authLoading } = useAuth();

  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user?.id) {
      router.push("/login");
      return;
    }

    function loadHistory() {
      const interviews = getInterviewHistory(user.id);

      setHistory(Array.isArray(interviews) ? interviews : []);
    }

    loadHistory();

    window.addEventListener("storage", loadHistory);

    window.addEventListener("interviewHistoryUpdated", loadHistory);

    return () => {
      window.removeEventListener("storage", loadHistory);

      window.removeEventListener("interviewHistoryUpdated", loadHistory);
    };
  }, [user, authLoading, router]);

  const stats = useMemo(() => {
    if (!history.length) {
      return {
        totalInterviews: 0,
        averageScore: 0,
        bestScore: 0,
        questionsAnswered: 0,
      };
    }

    const totalScore = history.reduce(
      (sum, interview) => sum + Number(interview?.overallScore || 0),
      0,
    );

    const averageScore = totalScore / history.length;

    const bestScore = Math.max(
      ...history.map((interview) => Number(interview?.overallScore || 0)),
    );

    const questionsAnswered = history.reduce(
      (sum, interview) => sum + Number(interview?.totalQuestions || 0),
      0,
    );

    return {
      totalInterviews: history.length,

      averageScore: Number(averageScore.toFixed(1)),

      bestScore: Number(bestScore.toFixed(1)),

      questionsAnswered,
    };
  }, [history]);

  const topicPerformance = useMemo(() => {
    const topicMap = {};

    history.forEach((interview) => {
      if (!Array.isArray(interview?.topicScores)) {
        return;
      }

      interview.topicScores.forEach((topic) => {
        if (!topic?.topic) {
          return;
        }

        if (!topicMap[topic.topic]) {
          topicMap[topic.topic] = [];
        }

        topicMap[topic.topic].push(Number(topic.score || 0));
      });
    });

    return Object.entries(topicMap)
      .map(([topic, scores]) => {
        if (!scores.length) {
          return {
            topic,
            score: 0,
          };
        }

        const average =
          scores.reduce((sum, score) => sum + score, 0) / scores.length;

        return {
          topic,
          score: Number(average.toFixed(1)),
        };
      })
      .sort((a, b) => b.score - a.score);
  }, [history]);

  const strongestTopic =
    topicPerformance.length > 0 ? topicPerformance[0] : null;

  const needsPractice =
    topicPerformance.length > 0
      ? topicPerformance[topicPerformance.length - 1]
      : null;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex">
          <Sidebar />

          <main className="min-w-0 flex-1 p-6 md:p-10">
            <div className="mx-auto">
              <div className="animate-pulse">
                <div className="h-8 w-48 rounded bg-slate-800" />

                <div className="mt-3 h-4 w-80 rounded bg-slate-800" />

                <div className="mt-10 h-32 rounded-2xl bg-slate-900" />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6 md:p-10">
          <div className="mx-auto">
            <DashboardHeader user={user} />

            <DashboardStats stats={stats} />

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              <PerformanceSection history={history} />

              <TopicPerformance
                topicPerformance={topicPerformance}
                strongestTopic={strongestTopic}
                needsPractice={needsPractice}
              />
            </div>

            <RecentInterviews history={history} />
          </div>
        </main>
      </div>
    </div>
  );
}
