"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Brain,
  FileText,
  Home,
  LogOut,
  Menu,
  Settings,
  X,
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

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    try {
      setIsMobileMenuOpen(false);

      logout();

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleNavigation = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (href) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* =========================================
          MOBILE HEADER
      ========================================= */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-slate-950 px-4 md:hidden">
        {/* Logo */}
        <Link
          href="/"
          onClick={handleNavigation}
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
            <Brain size={20} />
          </div>

          <span className="font-semibold text-white">
            Interview
            <span className="text-blue-500">AI</span>
          </span>
        </Link>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/5 hover:text-white"
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* =========================================
          MOBILE OVERLAY
      ========================================= */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* =========================================
          MOBILE DRAWER
      ========================================= */}
      <aside
        className={`fixed left-0 top-0 z-[60] h-screen w-72 border-r border-white/10 bg-slate-950 p-5 transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Drawer Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            onClick={handleNavigation}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <Brain size={20} />
            </div>

            <span className="font-semibold text-white">
              Interview
              <span className="text-blue-500">AI</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* User Information */}
        {user && (
          <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="truncate text-sm font-medium text-white">
              {user.name}
            </p>

            <p className="mt-1 truncate text-xs text-slate-500">
              {user.email}
            </p>

            {user.department && (
              <p className="mt-2 text-xs text-blue-400">
                {user.department}
              </p>
            )}
          </div>
        )}

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavigation}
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

          {/* Settings */}
          <Link
            href="/settings"
            onClick={handleNavigation}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
              isActive("/settings")
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Settings size={18} />
            Settings
          </Link>
        </nav>

        {/* Logout */}
        <div className="absolute bottom-5 left-5 right-5">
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

      {/* =========================================
          DESKTOP SIDEBAR
      ========================================= */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 shrink-0 border-r border-white/10 bg-slate-950 p-5 md:block">
        {/* Logo */}
        <Link href="/" className="mb-10 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
            <Brain size={20} />
          </div>

          <span className="font-semibold text-white">
            Interview
            <span className="text-blue-500">AI</span>
          </span>
        </Link>

        {/* User Information */}
        {user && (
          <div className="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="truncate text-sm font-medium text-white">
              {user.name}
            </p>

            <p className="mt-1 truncate text-xs text-slate-500">
              {user.email}
            </p>

            {user.department && (
              <p className="mt-2 text-xs text-blue-400">
                {user.department}
              </p>
            )}
          </div>
        )}

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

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

        {/* Bottom Navigation */}
        <div className="absolute bottom-5 left-5 right-5 space-y-2">
          <Link
            href="/settings"
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
              isActive("/settings")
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
    </>
  );
}