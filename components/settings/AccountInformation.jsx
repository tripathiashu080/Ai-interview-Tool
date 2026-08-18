export default function AccountInformation({
  user,
  settings,
  departmentConfig,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-800 bg-[#0b1120] p-6">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600/10 text-xl">
          👤
        </div>

        <div>
          <h2 className="text-lg font-semibold">Account Information</h2>

          <p className="text-sm text-slate-500">Your account details.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <p className="mb-1 text-xs text-slate-500">Full Name</p>

          <p className="font-medium text-slate-200">{user.name}</p>
        </div>

        <div>
          <p className="mb-1 text-xs text-slate-500">Email</p>

          <p className="font-medium text-slate-200">{user.email}</p>
        </div>

        <div>
          <p className="mb-1 text-xs text-slate-500">Department</p>

          <p className="font-medium text-slate-200">
            {departmentConfig.icon} {departmentConfig.label}
          </p>
        </div>

        <div>
          <p className="mb-1 text-xs text-slate-500">Current Role</p>

          <p className="font-medium text-slate-200">
            {user.role || settings.role}
          </p>
        </div>

        <div>
          <p className="mb-1 text-xs text-slate-500">Account ID</p>

          <p className="truncate font-mono text-sm text-slate-400">{user.id}</p>
        </div>
      </div>
    </section>
  );
}
