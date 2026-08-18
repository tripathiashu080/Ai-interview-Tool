export default function DepartmentInfo({
  departmentConfig,
}) {
  return (
    <section className="mb-6 rounded-2xl border border-blue-900/50 bg-blue-950/20 p-5">

      <div className="flex items-start gap-4">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-2xl">
          {departmentConfig.icon}
        </div>

        <div className="min-w-0">

          <p className="text-xs font-medium uppercase tracking-wide text-blue-400">
            Your Department
          </p>

          <h2 className="mt-1 text-xl font-semibold">
            {departmentConfig.label}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {departmentConfig.description}
          </p>

        </div>

      </div>

    </section>
  );
}