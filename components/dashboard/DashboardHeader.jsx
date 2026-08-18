"use client";

import { Brain, Play } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardHeader({ user }) {
  const router = useRouter();

  return (
    <header className="mb-8 md:mt-0 mt-12 flex items-center gap-3 md:flex-row flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 text-blue-500">
          <Brain size={18} />

          <span className="text-sm font-medium">AI Interview Copilot</span>
        </div>

        <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>

        <p className="mt-2 text-slate-400">
          Welcome back,{" "}
          <span className="font-medium text-white">
            {user?.name || "there"}
          </span>
          . Track your interview performance and identify areas to improve.
        </p>

        {user?.department && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400">
              {user.department}
            </span>

            {user?.role && (
              <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
                {user.role}
              </span>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => router.push("/interview")}
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-3 md:px-5 py-3 whitespace-nowrap text-sm font-medium transition hover:bg-blue-500"
      >
        <Play size={17} />
        Start Interview
      </button>
    </header>
  );
}
