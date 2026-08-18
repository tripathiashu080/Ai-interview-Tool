import {
  Brain,
  Clock,
  Target,
  TrendingUp,
} from "lucide-react";

import StatCard from "./StatCard";

export default function DashboardStats({
  stats,
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

      <StatCard
        icon={<Brain size={18} />}
        label="Total Interviews"
        value={stats.totalInterviews}
      />

      <StatCard
        icon={<TrendingUp size={18} />}
        label="Average Score"
        value={`${stats.averageScore}/10`}
      />

      <StatCard
        icon={<Target size={18} />}
        label="Best Score"
        value={`${stats.bestScore}/10`}
      />

      <StatCard
        icon={<Clock size={18} />}
        label="Questions Answered"
        value={stats.questionsAnswered}
      />

    </div>
  );
}