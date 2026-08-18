"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Brain,
  FileText,
  Home,
  LogOut,
  Settings,
} from "lucide-react";

import { useAuth } from "@/components/AuthProvider";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    label: "Interviews",
    href: "/interviews",
    icon: Brain,
  },
  {
    label: "Resume",
    href: "/resume",
    icon: FileText,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    try {
      logout();

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 shrink-0 border-r border-white/10 bg-slate-950 p-5 md:block">
      <Link href="/" className="mb-10 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
          <Brain size={20} />
        </div>

        <span className="font-semibold">
          Interview
          <span className="text-blue-500">AI</span>
        </span>
      </Link>

      {user && (
        <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="truncate text-sm font-medium text-white">{user.name}</p>

          <p className="mt-1 truncate text-xs text-slate-500">{user.email}</p>

          {user.department && (
            <p className="mt-2 text-xs text-blue-400">{user.department}</p>
          )}
        </div>
      )}

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={18} />

              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-5 left-5 right-5 space-y-2">
        <Link
          href="/settings"
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
            pathname === "/settings" || pathname.startsWith("/settings/")
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          <Settings size={18} />
          Settings
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
