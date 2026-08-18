"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { ArrowLeft, Brain, ChevronRight, XCircle } from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/components/AuthProvider";

import {
  getInterviewById,
  getLatestInterviewResult,
} from "@/lib/interviewStorage";

import ResultContent from "./ResultContent";

export default function ResultPageParent() {
  const { user, loading: authLoading } = useAuth();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user?.id) {
      setResult(null);
      setNotFound(true);
      setLoading(false);
      return;
    }

    try {
      const params = new URLSearchParams(window.location.search);

      const resultId = params.get("id");

      if (resultId) {
        const selectedResult = getInterviewById(user.id, resultId);

        if (selectedResult) {
          setResult(selectedResult);
          setNotFound(false);
        } else {
          setResult(null);
          setNotFound(true);
        }

        setLoading(false);
        return;
      }

      const latestResult = getLatestInterviewResult(user.id);

      if (latestResult) {
        setResult(latestResult);
        setNotFound(false);
      } else {
        setResult(null);
        setNotFound(false);
      }

      setLoading(false);
    } catch (error) {
      console.error("Failed to load interview result:", error);

      setResult(null);
      setNotFound(true);
      setLoading(false);
    }
  }, [user?.id, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex">
          <Sidebar />

          <main className="flex min-h-screen flex-1 items-center justify-center p-6 md:ml-64">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/10">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Loading interview result...
              </p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex">
          <Sidebar />

          <main className="flex min-h-screen flex-1 items-center justify-center p-6">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                <XCircle size={30} className="text-red-400" />
              </div>

              <h1 className="mt-5 text-xl font-semibold">
                Interview result not found
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                The selected interview result could not be found in your
                interview history.
              </p>

              <div className="mt-6 flex justify-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-medium hover:bg-white/5"
                >
                  <ArrowLeft size={16} />
                  Dashboard
                </Link>

                <Link
                  href="/interview"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500"
                >
                  Start Interview
                  <ChevronRight size={17} />
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex">
          <Sidebar />

          <main className="flex min-h-screen flex-1 items-center justify-center p-6 md:ml-64">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                <Brain size={30} className="text-slate-500" />
              </div>

              <h1 className="mt-5 text-xl font-semibold">
                No interview result found
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Complete an interview to see your performance.
              </p>

              <Link
                href="/interview"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500"
              >
                Start Interview
                <ChevronRight size={17} />
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return <ResultContent result={result} />;
}
