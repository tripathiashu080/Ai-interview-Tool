"use client";

import Link from "next/link";

import {
  ArrowLeft,
  FileText,
  Trash2,
} from "lucide-react";

export default function ResumeHeader({
  hasAnalysis,
  onClearAnalysis,
}) {
  return (
    <header className="mb-8">

      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-white"
      >
        <ArrowLeft size={16} />

        Back to Dashboard
      </Link>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">

        <div>

          <div className="flex items-center gap-2 text-blue-400">

            <FileText size={18} />

            <span className="text-sm font-medium">
              Resume Analysis
            </span>

          </div>

          <h1 className="mt-3 text-3xl font-bold">
            Analyze your resume
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            Upload your resume and let AI identify
            your strengths, missing skills, ATS
            keywords and areas to improve.
          </p>

        </div>

        {hasAnalysis && (
          <button
            type="button"
            onClick={onClearAnalysis}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 px-4 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            <Trash2 size={16} />

            Clear Analysis
          </button>
        )}

      </div>

    </header>
  );
}