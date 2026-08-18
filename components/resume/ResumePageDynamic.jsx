import React from 'react'
 import dynamic from "next/dynamic";

const ResumePageDynamic = () => {
   

const ResumePage = dynamic(
  () => import("./ResumePage"),
  {
    loading: () => (
      <div className="min-h-screen bg-slate-950">
        <main className="min-h-screen p-6 md:p-10">
          <div className="mx-auto max-w-6xl animate-pulse">
            <div className="h-4 w-32 rounded bg-slate-800" />

            <div className="mt-6 h-9 w-72 rounded bg-slate-800" />

            <div className="mt-3 h-4 w-[500px] max-w-full rounded bg-slate-800" />

            <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
              <div className="h-[380px] rounded-2xl bg-slate-900" />
              <div className="h-[380px] rounded-2xl bg-slate-900" />
            </div>
          </div>
        </main>
      </div>
    ),
  }
);
 return <ResumePage />;
}

export default ResumePageDynamic