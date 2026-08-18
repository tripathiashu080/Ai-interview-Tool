import {
  FileText,
} from "lucide-react";

export default function ProjectsSection({
  projects,
}) {
  if (
    !Array.isArray(projects) ||
    projects.length === 0
  ) {
    return null;
  }

  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
          <FileText size={19} />
        </div>

        <div>

          <h2 className="font-semibold">
            Projects & Experience
          </h2>

          <p className="text-sm text-slate-500">
            Projects detected from your resume.
          </p>

        </div>

      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">

        {projects.map(
          (project, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-slate-950 p-5"
            >

              <h3 className="font-medium">
                {project.name ||
                  `Project ${index + 1}`}
              </h3>

              {project.description && (
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {project.description}
                </p>
              )}

              {Array.isArray(
                project.technologies
              ) &&
                project.technologies.length >
                  0 && (
                  <div className="mt-4 flex flex-wrap gap-2">

                    {project.technologies.map(
                      (
                        technology,
                        techIndex
                      ) => (
                        <span
                          key={techIndex}
                          className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-400"
                        >
                          {technology}
                        </span>
                      )
                    )}

                  </div>
                )}

            </div>
          )
        )}

      </div>

    </section>
  );
}