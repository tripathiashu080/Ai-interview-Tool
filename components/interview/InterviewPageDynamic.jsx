"use client";

import dynamic from "next/dynamic";
import React from "react";

const InterviewPageDynamic = () => {
  const InterviewPage = dynamic(() => import("./InterviewPage"), {
    loading: () => (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex min-h-screen items-center justify-center">
          <div className="flex items-center gap-3 text-slate-400">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
            Loading interview...
          </div>
        </div>
      </div>
    ),
  });
  return <InterviewPage />;
};

export default InterviewPageDynamic;
