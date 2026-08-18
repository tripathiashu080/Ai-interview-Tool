'use client'

import React from 'react'
import dynamic from "next/dynamic";


const SettingsDynamicPage = () => {

    const SettingsPage = dynamic(
  () => import("./SettingsPage"),
  {
    loading: () => (
      <div className="min-h-screen bg-[#020617]">
        <main className="min-h-screen p-6 md:p-10">
          <div className="mx-auto max-w-6xl animate-pulse">

            <div className="h-4 w-40 rounded bg-slate-800" />

            <div className="mt-6 h-9 w-48 rounded bg-slate-800" />

            <div className="mt-3 h-4 w-96 max-w-full rounded bg-slate-800" />

            <div className="mt-10 h-24 rounded-2xl bg-slate-900" />

            <div className="mt-6 h-96 rounded-2xl bg-slate-900" />

          </div>
        </main>
      </div>
    ),
  }
);

  return (
   <SettingsPage/>
  )
}

export default SettingsDynamicPage