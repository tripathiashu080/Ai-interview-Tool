"use client";

export default function InterviewPreferences({
  settings,
  departmentConfig,
  updateSetting,
}) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-[#0b1120] p-6">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/10 text-xl">
          💼
        </div>

        <div>
          <h2 className="text-lg font-semibold">Interview Preferences</h2>

          <p className="text-sm text-slate-500">
            These settings will be used when starting a new interview.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Default Job Role
          </label>

          <select
            value={settings.role}
            onChange={(event) => updateSetting("role", event.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none focus:border-blue-500"
          >
            {departmentConfig.roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>


        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Experience
          </label>

          <select
            value={settings.experience}
            onChange={(event) =>
              updateSetting("experience", event.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none focus:border-blue-500"
          >
            <option value="Fresher">Fresher</option>

            <option value="1 Year">1 Year</option>

            <option value="2 Years">2 Years</option>

            <option value="3 Years">3 Years</option>

            <option value="4 Years">4 Years</option>

            <option value="5 Years">5 Years</option>

            <option value="5+ Years">5+ Years</option>

            <option value="10+ Years">10+ Years</option>
          </select>
        </div>


        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Default Difficulty
          </label>

          <select
            value={settings.difficulty}
            onChange={(event) =>
              updateSetting("difficulty", event.target.value)
            }
            className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none focus:border-blue-500"
          >
            <option value="Easy">Easy</option>

            <option value="Medium">Medium</option>

            <option value="Hard">Hard</option>
          </select>
        </div>


        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Questions Per Interview
          </label>

          <select
            value={settings.questionCount}
            onChange={(event) =>
              updateSetting("questionCount", Number(event.target.value))
            }
            className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none focus:border-blue-500"
          >
            <option value={5}>5 Questions</option>

            <option value={7}>7 Questions</option>

            <option value={10}>10 Questions</option>

            <option value={15}>15 Questions</option>
          </select>
        </div>
      </div>


      <div className="mt-6">
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Resume Personalization
        </label>

        <div className="flex items-center justify-between rounded-xl border border-purple-800/70 bg-purple-950/20 p-4">
          <div className="flex items-center gap-4">
            <div className="text-2xl">✨</div>

            <div>
              <h3 className="font-medium text-purple-200">
                AI Resume Personalization
              </h3>

              <p className="text-sm text-slate-500">
                Generate questions based on your resume.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              updateSetting(
                "resumePersonalization",
                !settings.resumePersonalization,
              )
            }
            className={`relative h-6 w-11 rounded-full transition ${
              settings.resumePersonalization ? "bg-blue-600" : "bg-slate-700"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                settings.resumePersonalization ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
