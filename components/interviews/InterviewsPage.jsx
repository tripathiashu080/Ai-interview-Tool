"use client";

import { useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import { getInterviewHistory } from "@/lib/interviewStorage";

import { useAuth } from "@/components/AuthProvider";

import InterviewsHeader from "./InterviewsHeader";
import InterviewStats from "./InterviewStats";
import InterviewFilters from "./InterviewFilters";
import InterviewHistory from "./InterviewHistory";
import InterviewsEmptyState from "./InterviewsEmptyState";

export default function InterviewsPage() {
  const router = useRouter();

  const { user, loading: authLoading } = useAuth();

  const [history, setHistory] = useState([]);

  const [search, setSearch] = useState("");

  const [difficulty, setDifficulty] = useState("All Difficulties");

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user?.id) {
      router.push("/login");
      return;
    }

    function loadHistory() {
      const data = getInterviewHistory(user.id);

      if (Array.isArray(data)) {
        setHistory(data);
      } else {
        setHistory([]);
      }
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

    const scores = history.map((interview) =>
      Number(interview?.overallScore || 0),
    );

    const totalScore = scores.reduce((sum, score) => sum + score, 0);

    const averageScore = totalScore / history.length;

    const bestScore = Math.max(...scores);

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

  const filteredHistory = useMemo(() => {
    const query = search.trim().toLowerCase();

    return history.filter((interview) => {
      const role = String(interview?.role || "").toLowerCase();

      const interviewDifficulty = String(interview?.difficulty || "");

      const matchesSearch =
        !query ||
        role.includes(query) ||
        interviewDifficulty.toLowerCase().includes(query);

      const matchesDifficulty =
        difficulty === "All Difficulties" || interviewDifficulty === difficulty;

      return matchesSearch && matchesDifficulty;
    });
  }, [history, search, difficulty]);

  function formatDate(date) {
    if (!date) {
      return "—";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function getScoreClass(score) {
    const value = Number(score || 0);

    if (value >= 8.5) {
      return "text-emerald-400";
    }

    if (value >= 7) {
      return "text-blue-400";
    }

    return "text-yellow-400";
  }

  function openInterview(interview) {
    if (!interview?.id) {
      return;
    }

    router.push(`/interview/results?id=${encodeURIComponent(interview.id)}`);
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <main className="p-6 md:p-10">
          <div className="mx-auto max-w-6xl">
            <div className="animate-pulse">
              <div className="h-8 w-48 rounded bg-slate-800" />

              <div className="mt-3 h-4 w-80 rounded bg-slate-800" />

              <div className="mt-10 h-40 rounded-2xl bg-slate-900" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!history.length) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <main className="p-6 md:p-10">
          <div className="mx-auto max-w-6xl">
            <InterviewsHeader onStart={() => router.push("/interview")} />

            <InterviewsEmptyState onStart={() => router.push("/interview")} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="p-6 md:p-10">
        <div className="mx-auto">
          <InterviewsHeader onStart={() => router.push("/interview")} />

          <InterviewStats stats={stats} />

          <InterviewFilters
            search={search}
            setSearch={setSearch}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
          />

          <InterviewHistory
            filteredHistory={filteredHistory}
            formatDate={formatDate}
            getScoreClass={getScoreClass}
            onView={openInterview}
            onClearFilters={() => {
              setSearch("");
              setDifficulty("All Difficulties");
            }}
          />
        </div>
      </main>
    </div>
  );
}
