import AnalyticsDynamic from "@/components/analytics/AnalyticsDynamic";

export const metadata = {
  title: "Analytics | InterviewAI",
  description:
    "Track your interview performance, strengths, weaknesses and progress.",
};

export default function AnalyticsPage() {
  return (
    <main className="w-full">
      <AnalyticsDynamic />
    </main>
  );
}