import Link from "next/link";

import {
  Brain,
  ChevronRight,
} from "lucide-react";

export default function PersonalizedInterview() {
  return (
    <section className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

        <div className="flex items-start gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
            <Brain size={21} />
          </div>

          <div>

            <h2 className="font-semibold">
              Resume personalization enabled
            </h2>

            <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">
              Your resume analysis will be used
              by the AI interviewer to create
              personalized technical questions.
            </p>

          </div>

        </div>

        <Link
          href="/interview"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500"
        >
          Start Personalized Interview

          <ChevronRight size={17} />
        </Link>

      </div>

    </section>
  );
}