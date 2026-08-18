"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./layout/Sidebar";

export default function AppShell({ children }) {
  const pathname = usePathname();

  const publicPages = [
    "/",
    "/login",
    "/signup",
  ];

  const isPublicPage = publicPages.includes(pathname);

  /*
   * Public pages don't use the application sidebar.
   *
   * Keep the existing behavior unchanged.
   */
  if (isPublicPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="min-h-screen md:ml-64">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{
              opacity: 0,
              y: 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -4,
            }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-h-screen"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}