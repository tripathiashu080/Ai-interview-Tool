"use client";

import dynamic from "next/dynamic";

const AnalyticsPage = dynamic(
  () => import("./AnalyticsPage"),
  {
    ssr: false,

    loading: () => (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />

          <p className="text-sm text-slate-500">
            Loading analytics...
          </p>
        </div>
      </div>
    ),
  }
);

export default function AnalyticsDynamic() {
  return <AnalyticsPage />;
}