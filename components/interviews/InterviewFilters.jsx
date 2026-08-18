"use client";

import {
  Search,
} from "lucide-react";

export default function InterviewFilters({
  search,
  setSearch,
  difficulty,
  setDifficulty,
}) {
  return (
    <section className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-3">

      <div className="flex flex-col gap-3 md:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            placeholder="Search by role or difficulty..."
            className="h-11 w-full rounded-xl border border-white/10 bg-slate-950/80 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />

        </div>

        <select
          value={difficulty}
          onChange={(event) =>
            setDifficulty(
              event.target.value
            )
          }
          className="h-11 rounded-xl border border-white/10 bg-slate-950 px-4 text-sm text-white outline-none focus:border-blue-500"
        >
          <option value="All Difficulties">
            All Difficulties
          </option>

          <option value="Easy">
            Easy
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Hard">
            Hard
          </option>

        </select>

      </div>

    </section>
  );
}