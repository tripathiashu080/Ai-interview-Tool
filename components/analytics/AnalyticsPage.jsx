"use client";

import { useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import AnalyticsHeader from "./AnalyticsHeader";
import AnalyticsStats from "./AnalyticsStats";
import ScoreTrend from "./ScoreTrend";
import PracticeProgress from "./PracticeProgress";
import TopicAnalysis from "./TopicAnalysis";
import StrengthAreas from "./StrengthAreas";
import RecommendedPractice from "./RecommendedPractice";
import InterviewHistory from "./InterviewHistory";
import EmptyAnalytics from "./EmptyAnalytics";

import { getInterviewHistory } from "@/lib/interviewStorage";

import { useAuth } from "@/components/AuthProvider";

import {
  formatDate,
  getScore,
  getQuestionCount,
  isPracticeInterview,
} from "@/lib/analyticsUtils";

export default function AnalyticsPage() {
  const router = useRouter();

  const { user, loading: authLoading } = useAuth();

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  const [selectedPracticeTopic, setSelectedPracticeTopic] = useState("");

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user?.id) {
      setHistory([]);
      setLoading(false);
      return;
    }

    const loadHistory = () => {
      try {
        const data = getInterviewHistory(user.id);

        setHistory(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load analytics history:", error);

        setHistory([]);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();

    window.addEventListener("interviewHistoryUpdated", loadHistory);

    window.addEventListener("storage", loadHistory);

    return () => {
      window.removeEventListener("interviewHistoryUpdated", loadHistory);

      window.removeEventListener("storage", loadHistory);
    };
  }, [user?.id, authLoading]);

  const sortedHistory = useMemo(() => {
    return [...history].sort((a, b) => {
      const dateA = new Date(a?.completedAt || a?.createdAt || 0).getTime();

      const dateB = new Date(b?.completedAt || b?.createdAt || 0).getTime();

      return dateA - dateB;
    });
  }, [history]);

  const latestInterview = useMemo(() => {
    if (!history.length) {
      return null;
    }

    return [...history].sort((a, b) => {
      const dateA = new Date(a?.completedAt || a?.createdAt || 0).getTime();

      const dateB = new Date(b?.completedAt || b?.createdAt || 0).getTime();

      return dateB - dateA;
    })[0];
  }, [history]);

  const stats = useMemo(() => {
    if (!history.length) {
      return {
        total: 0,
        average: "0.0",
        best: "0.0",
        questions: 0,
      };
    }

    const scores = history.map((item) => getScore(item));

    const totalScore = scores.reduce((sum, score) => sum + score, 0);

    const average = totalScore / scores.length;

    const best = Math.max(...scores);

    const questions = history.reduce(
      (sum, item) => sum + getQuestionCount(item),
      0,
    );

    return {
      total: history.length,
      average: average.toFixed(1),
      best: best.toFixed(1),
      questions,
    };
  }, [history]);

  const chartData = useMemo(() => {
    return sortedHistory.map((item, index) => ({
      name: `#${index + 1}`,

      score: Number(getScore(item).toFixed(1)),

      date: formatDate(item?.completedAt || item?.createdAt),
    }));
  }, [sortedHistory]);

  const topicPerformance = useMemo(() => {
    const topicMap = {};

    const addTopicScore = (topic, score) => {
      if (topic === undefined || topic === null) {
        return;
      }

      const cleanTopic = String(topic).trim();

      if (!cleanTopic) {
        return;
      }

      if (/^\d+$/.test(cleanTopic)) {
        return;
      }

      const numericScore = Number(score);

      if (!Number.isFinite(numericScore)) {
        return;
      }

      if (numericScore < 0 || numericScore > 10) {
        return;
      }

      if (!topicMap[cleanTopic]) {
        topicMap[cleanTopic] = {
          topic: cleanTopic,
          total: 0,
          attempts: 0,
        };
      }

      topicMap[cleanTopic].total += numericScore;

      topicMap[cleanTopic].attempts += 1;
    };

    history.forEach((interview) => {
      let topicScoreSourceFound = false;

      if (
        interview?.topicScores &&
        typeof interview.topicScores === "object" &&
        !Array.isArray(interview.topicScores)
      ) {
        Object.entries(interview.topicScores).forEach(([topic, value]) => {
          if (/^\d+$/.test(String(topic))) {
            return;
          }

          let score = value;

          if (value && typeof value === "object") {
            score = value.score ?? value.average ?? value.rating;
          }

          if (score === undefined || score === null) {
            return;
          }

          addTopicScore(topic, score);

          topicScoreSourceFound = true;
        });
      }

      if (
        Array.isArray(interview?.topicScores) &&
        Array.isArray(interview?.topics) &&
        interview.topics.length > 0
      ) {
        interview.topicScores.forEach((scoreItem, index) => {
          const topicItem = interview.topics[index];

          let topic;

          if (typeof topicItem === "string") {
            topic = topicItem;
          } else if (topicItem && typeof topicItem === "object") {
            topic = topicItem.name || topicItem.topic || topicItem.title;
          }

          let score = scoreItem;

          if (scoreItem && typeof scoreItem === "object") {
            score = scoreItem.score ?? scoreItem.average ?? scoreItem.rating;
          }

          if (topic && score !== undefined && score !== null) {
            addTopicScore(topic, score);

            topicScoreSourceFound = true;
          }
        });
      }

      if (!topicScoreSourceFound && Array.isArray(interview?.topics)) {
        interview.topics.forEach((topicItem) => {
          if (!topicItem || typeof topicItem !== "object") {
            return;
          }

          const topic = topicItem.name || topicItem.topic || topicItem.title;

          const score =
            topicItem.score ?? topicItem.average ?? topicItem.rating;

          if (topic && score !== undefined && score !== null) {
            addTopicScore(topic, score);
          }
        });
      }

      if (!topicScoreSourceFound && Array.isArray(interview?.evaluations)) {
        interview.evaluations.forEach((evaluation) => {
          if (!evaluation) {
            return;
          }

          const topic =
            evaluation.topic || evaluation.category || evaluation.name;

          const score =
            evaluation.score ?? evaluation.rating ?? evaluation.average;

          if (topic && score !== undefined && score !== null) {
            addTopicScore(topic, score);
          }
        });
      }
    });

    return Object.values(topicMap)
      .map((item) => ({
        topic: item.topic,

        score:
          item.attempts > 0
            ? Number((item.total / item.attempts).toFixed(1))
            : 0,

        attempts: item.attempts,
      }))
      .sort((a, b) => b.score - a.score);
  }, [history]);

  const strengths = useMemo(() => {
    return topicPerformance.filter((topic) => topic.score >= 8).slice(0, 3);
  }, [topicPerformance]);

  const improvementAreas = useMemo(() => {
    return [...topicPerformance]
      .filter((topic) => topic.score < 8)
      .sort((a, b) => a.score - b.score)
      .slice(0, 3);
  }, [topicPerformance]);

  const practiceInterviews = useMemo(() => {
    return history.filter((item) => isPracticeInterview(item));
  }, [history]);

  const practiceTopics = useMemo(() => {
    const topics = practiceInterviews
      .map((item) => item?.practiceTopic || item?.topic || item?.selectedTopic)
      .filter(Boolean);

    return [...new Set(topics)];
  }, [practiceInterviews]);

  useEffect(() => {
    if (!selectedPracticeTopic && practiceTopics.length) {
      setSelectedPracticeTopic(practiceTopics[0]);

      return;
    }

    if (
      selectedPracticeTopic &&
      !practiceTopics.includes(selectedPracticeTopic) &&
      practiceTopics.length
    ) {
      setSelectedPracticeTopic(practiceTopics[0]);
    }
  }, [practiceTopics, selectedPracticeTopic]);

  const selectedPracticeHistory = useMemo(() => {
    if (!selectedPracticeTopic) {
      return practiceInterviews;
    }

    return practiceInterviews.filter(
      (item) =>
        (item?.practiceTopic || item?.topic || item?.selectedTopic) ===
        selectedPracticeTopic,
    );
  }, [practiceInterviews, selectedPracticeTopic]);

  const practiceSummary = useMemo(() => {
    if (!selectedPracticeHistory.length) {
      return {
        average: "0.0",
        attempts: 0,
        latest: "0.0",
        improvement: 0,
      };
    }

    const scores = selectedPracticeHistory.map((item) => getScore(item));

    const average =
      scores.reduce((sum, score) => sum + score, 0) / scores.length;

    const latest = scores[scores.length - 1] || 0;

    const first = scores[0] || 0;

    const improvement = Number((latest - first).toFixed(1));

    return {
      average: average.toFixed(1),

      attempts: scores.length,

      latest: latest.toFixed(1),

      improvement,
    };
  }, [selectedPracticeHistory]);

  const practiceChartData = useMemo(() => {
    return selectedPracticeHistory.map((item, index) => ({
      name: `#${index + 1}`,

      score: Number(getScore(item).toFixed(1)),

      date: formatDate(item?.completedAt || item?.createdAt),
    }));
  }, [selectedPracticeHistory]);

  const handlePractice = () => {
    if (!improvementAreas.length) {
      return;
    }

    const topic = improvementAreas[0]?.topic;

    if (!topic) {
      return;
    }

    router.push(`/interview?practice=${encodeURIComponent(topic)}`);
  };

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-sm text-slate-500">Loading analytics...</div>
      </div>
    );
  }
  if (!history.length) {
    return <EmptyAnalytics />;
  }

  return (
    <div className="w-full px-6 md:px-16 py-10">
      <AnalyticsHeader latestInterview={latestInterview} />

      <AnalyticsStats stats={stats} />

      <ScoreTrend chartData={chartData} />

      <PracticeProgress
        practiceProgress={practiceInterviews}
        practiceTopics={practiceTopics}
        selectedPracticeTopic={selectedPracticeTopic}
        setSelectedPracticeTopic={setSelectedPracticeTopic}
        practiceSummary={practiceSummary}
        practiceChartData={practiceChartData}
      />

      <TopicAnalysis topicPerformance={topicPerformance} />

      <StrengthAreas
        strengths={strengths}
        improvementAreas={improvementAreas}
      />

      <RecommendedPractice
        improvementAreas={improvementAreas}
        onPractice={handlePractice}
      />

      <InterviewHistory history={history} />
    </div>
  );
}
