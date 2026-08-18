import dynamic from 'next/dynamic';
import React from 'react'

const InterviewPageDynamic = () => {

    const InterviewsPage = dynamic(
  () => import("./InterviewsPage"),
  {
    loading: () => (
      <div className="min-h-screen bg-slate-950 text-white">
        <main className="p-6 md:p-10">
          <div className="mx-auto max-w-6xl animate-pulse">

            <div className="h-8 w-48 rounded bg-slate-800" />

            <div className="mt-3 h-4 w-80 rounded bg-slate-800" />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              <div className="h-32 rounded-2xl bg-slate-900" />

              <div className="h-32 rounded-2xl bg-slate-900" />

              <div className="h-32 rounded-2xl bg-slate-900" />

              <div className="h-32 rounded-2xl bg-slate-900" />

            </div>

            <div className="mt-7 h-16 rounded-2xl bg-slate-900" />

            <div className="mt-6 h-96 rounded-2xl bg-slate-900" />

          </div>
        </main>
      </div>
    ),
  }
);

  return <InterviewsPage/>
}

export default InterviewPageDynamic