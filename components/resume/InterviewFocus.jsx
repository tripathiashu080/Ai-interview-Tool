import {
  Brain,
} from "lucide-react";

import InterviewFocusCard from "./InterviewFocusCard";

export default function InterviewFocus({
  interviewFocus,
}) {
  const focus =
    interviewFocus || {};

  return (
    <section className="mt-6 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
          <Brain size={19} />
        </div>

        <div>

          <h2 className="font-semibold">
            AI Interview Focus
          </h2>

          <p className="text-sm text-slate-500">
            Areas the AI interviewer can use to
            personalize your technical interview.
          </p>

        </div>

      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">

        <InterviewFocusCard
          title="Skills to Question"
          items={
            focus.skillsToQuestion
          }
        />

        <InterviewFocusCard
          title="Projects to Question"
          items={
            focus.projectsToQuestion
          }
        />

        <InterviewFocusCard
          title="Experience Areas"
          items={
            focus.experienceAreas
          }
        />

        <InterviewFocusCard
          title="Potential Weak Areas"
          items={
            focus.potentialWeakAreas
          }
        />

      </div>

      <div className="mt-6">

        <p className="mb-3 text-sm font-medium">
          Recommended Interview Topics
        </p>

        <div className="flex flex-wrap gap-2">

          {Array.isArray(
            focus.recommendedTopics
          ) &&
          focus.recommendedTopics.length >
            0 ? (
            focus.recommendedTopics.map(
              (topic, index) => (
                <span
                  key={`${topic}-${index}`}
                  className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-3 py-2 text-xs text-purple-300"
                >
                  {topic}
                </span>
              )
            )
          ) : (
            <p className="text-sm text-slate-500">
              No interview topics available.
            </p>
          )}

        </div>

      </div>

    </section>
  );
}