import {
  BarChart3,
  Brain,
  Target,
  Trophy,
} from "lucide-react";

import StatCard from "./StatCard";

export default function InterviewStats({
  stats,
}) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

      <StatCard
        icon={
          <Brain size={18} />
        }
        label="Total Interviews"
        value={
          stats.totalInterviews
        }
        description="Completed interviews"
      />

      <StatCard
        icon={
          <BarChart3 size={18} />
        }
        label="Average Score"
        value={`${stats.averageScore}/10`}
        description="Across all interviews"
      />

      <StatCard
        icon={
          <Trophy size={18} />
        }
        label="Best Score"
        value={`${stats.bestScore}/10`}
        description="Highest interview score"
      />

      <StatCard
        icon={
          <Target size={18} />
        }
        label="Questions Answered"
        value={
          stats.questionsAnswered
        }
        description="Across all interviews"
      />

    </div>
  );
}