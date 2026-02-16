"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useSidebar } from "@/components/SidebarProvider";

const navItems = [
  { name: "Dashboard", href: "/", short: "DB", hint: "Overview" },
  { name: "Learning Path", href: "/learning-path", short: "LP", hint: "Progress" },
  { name: "Discovery", href: "/discovery", short: "DS", hint: "Catalog" },
  { name: "Quiz", href: "/quiz", short: "QZ", hint: "Practice" },
  { name: "Profile", href: "/profile", short: "PF", hint: "Account" },
];

export function Navigation() {
  const pathname = usePathname();
  const { isCollapsed, toggleSidebar } = useSidebar();

  return (
    <>
      <aside
        className={clsx(
          "panel hidden md:flex h-[calc(100vh-2rem)] flex-col overflow-y-auto overflow-x-visible rounded-[1.6rem] border border-slate-200/80 transition-all duration-300",
          isCollapsed ? "w-[82px]" : "w-[252px]"
        )}
      >
        <div className={clsx("px-4 pt-8 pb-3", isCollapsed ? "px-2.5" : "px-4.5")}>
          <div className={clsx("flex items-start", isCollapsed ? "justify-center" : "justify-between")}>
            {!isCollapsed && (
              <div className="space-y-1.5 pl-1">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] leading-[1.35] text-slate-500">Learning Workspace</p>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 text-xs font-bold text-white shadow-lg shadow-teal-800/20">
                    FA
                  </span>
                  <h2 className="text-[1.25rem] font-extrabold leading-tight tracking-tight text-slate-900">Flow Academy</h2>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={toggleSidebar}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md"
              aria-label="Toggle sidebar"
            >
              <span className="text-lg font-semibold leading-none">{isCollapsed ? ">" : "<"}</span>
            </button>
          </div>
        </div>

        <div className="px-3.5 pb-2">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        </div>

        <nav className="flex-1 min-h-0 space-y-1 overflow-y-auto px-2.5 py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                  className={clsx(
                  "group relative flex items-center gap-2 overflow-hidden rounded-xl border px-2.5 py-1.5 transition-all duration-300",
                  isCollapsed ? "justify-center" : "justify-start",
                  isActive
                    ? "border-teal-700 bg-teal-700 text-white shadow-lg shadow-teal-900/20"
                    : "border-transparent bg-white/65 text-slate-700 hover:-translate-y-0.5 hover:border-slate-200 hover:bg-white hover:shadow-sm"
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <span
                  className={clsx(
                    "absolute inset-y-2 left-1 w-1 rounded-full transition-all duration-300",
                    isActive ? "bg-white" : "bg-transparent group-hover:bg-teal-300"
                  )}
                />

                <span
                  className={clsx(
                    "relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold transition-transform duration-300",
                    isActive
                      ? "border-white/35 bg-white/10 text-white"
                      : "border-slate-200 bg-white text-slate-700 group-hover:scale-105"
                  )}
                >
                  {item.short}
                </span>

                {!isCollapsed && (
                  <span className="relative z-10 min-w-0 flex-1 pl-1">
                    <span className={clsx("block truncate text-[0.82rem] font-semibold leading-tight", isActive ? "text-white" : "text-slate-800")}>
                      {item.name}
                    </span>
                    <span className={clsx("block text-[9px] leading-tight", isActive ? "text-teal-100" : "text-slate-500")}>{item.hint}</span>
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 pt-2 pb-4 shrink-0">
          <div className={clsx("panel-strong rounded-xl border border-slate-200/80 p-2.5", isCollapsed ? "text-center" : "") }>
            {!isCollapsed ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">AI Boost</p>
                <p className="mt-1.5 text-[0.82rem] leading-[1.35] text-slate-700">Quiz generation and context retrieval are ready from your backend services.</p>
                <button className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[0.82rem] font-semibold leading-[1.2] text-slate-800 transition hover:bg-slate-50">
                  View System Status
                </button>
              </>
            ) : (
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-teal-100 text-xs font-bold text-teal-700">
                AI
              </span>
            )}
          </div>
        </div>
      </aside>

      <nav className="panel fixed bottom-3 left-3 right-3 z-50 rounded-2xl border border-slate-200/80 px-2 py-2 md:hidden">
        <ul className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex flex-col items-center justify-center rounded-xl px-1 py-2 transition-all duration-300",
                    isActive
                      ? "-translate-y-1 bg-teal-700 text-white shadow-md shadow-teal-900/25"
                      : "text-slate-600 hover:bg-white"
                  )}
                >
                  <span className={clsx(
                    "inline-flex size-6 items-center justify-center rounded-md text-[10px] font-bold",
                    isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700"
                  )}>
                    {item.short}
                  </span>
                  <span className={clsx("mt-1 text-[10px] font-semibold leading-none", isActive ? "text-white" : "text-slate-700")}>
                    {item.name.split(" ")[0]}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
