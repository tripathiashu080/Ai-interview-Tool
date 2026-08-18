import dynamic from 'next/dynamic';
import React from 'react'

const ResultPageDynamic = () => {

    const ResultPageParent = dynamic(
  () =>
    import(
      "./ResultPageParent"
    ),
  {
    loading: () => (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/10">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
            </div>

            <p className="mt-5 text-sm text-slate-400">
              Loading interview result...
            </p>
          </div>
        </div>
      </div>
    ),
  }
);

  return <ResultPageParent/>
}

export default ResultPageDynamic