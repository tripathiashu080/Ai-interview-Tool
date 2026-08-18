import {
  Brain,
  TrendingUp,
  Target,
  Award,
} from "lucide-react";

import AnalyticsCard from "./AnalyticsCard";

export default function AnalyticsStats({
  stats,
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <AnalyticsCard
        icon={<Brain size={18} />}
        label="Total Interviews"
        value={stats.total}
        description="Completed interviews"
      />

      <AnalyticsCard
        icon={<TrendingUp size={18} />}
        label="Average Score"
        value={`${stats.average}/10`}
        description="Across all interviews"
      />

      <AnalyticsCard
        icon={<Award size={18} />}
        label="Best Score"
        value={`${stats.best}/10`}
        description="Highest interview score"
      />

      <AnalyticsCard
        icon={<Target size={18} />}
        label="Questions Answered"
        value={stats.questions}
        description="Across all interviews"
      />
    </div>
  );
}