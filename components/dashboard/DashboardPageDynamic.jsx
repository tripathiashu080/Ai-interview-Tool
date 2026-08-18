import dynamic from 'next/dynamic';
import React from 'react'

const DashboardPageDynamic = () => {
    const DashboardPage = dynamic(
  () => import("./DashboardPage"),
  {
    loading: () => (
      <div className="min-h-screen bg-slate-950">
        <div className="flex min-h-screen">
          <main className="min-w-0 flex-1 p-6 md:p-10">
            <div className="mx-auto">
              <div className="animate-pulse">
                <div className="h-8 w-48 rounded bg-slate-800" />

                <div className="mt-3 h-4 w-80 rounded bg-slate-800" />

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="h-32 rounded-2xl bg-slate-900" />
                  <div className="h-32 rounded-2xl bg-slate-900" />
                  <div className="h-32 rounded-2xl bg-slate-900" />
                  <div className="h-32 rounded-2xl bg-slate-900" />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    ),
  }
);
  return <DashboardPage />;
}

export default DashboardPageDynamic