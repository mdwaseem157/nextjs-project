"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useSidebar } from "@/components/SidebarProvider";

const navItems = [
    { name: "Dashboard", href: "/", icon: "grid_view", iconActive: "grid_view" },
    { name: "Learning Path", href: "/learning-path", icon: "map", iconActive: "map" },
    { name: "Discovery", href: "/discovery", icon: "explore", iconActive: "explore" },
    { name: "Quiz", href: "/quiz", icon: "school", iconActive: "school" },
    { name: "Profile", href: "/profile", icon: "person", iconActive: "person" },
];

export function Navigation() {
    const pathname = usePathname();
    const { isCollapsed, toggleSidebar } = useSidebar();

    return (
        <>
            {/* Mobile Bottom Navigation - Floating Dock style */}
            <nav className="fixed bottom-6 left-6 right-6 z-50 md:hidden">
                <div className="glass-panel rounded-2xl px-6 py-4 flex items-center justify-between shadow-2xl shadow-primary/10">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={clsx(
                                    "flex flex-col items-center gap-1 transition-all duration-300",
                                    isActive
                                        ? "text-neon-cyan scale-110"
                                        : "text-slate-400 hover:text-white"
                                )}
                            >
                                <span
                                    className={clsx(
                                        "material-symbols-outlined text-2xl",
                                        isActive && "font-variation-FILL drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]"
                                    )}
                                >
                                    {isActive ? item.iconActive : item.icon}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* Desktop Sidebar Navigation - Floating Glass Panel */}
            <aside
                className={clsx(
                    "hidden md:flex h-full glass-panel flex-col justify-between z-50 rounded-3xl border border-white/5 transition-all duration-300 ease-in-out shrink-0",
                    isCollapsed ? "w-20" : "w-64"
                )}
            >
                {/* Header with Toggle - Positioned lower to avoid curve cutoff */}
                <div className={clsx("pt-8 px-6 pb-6 flex items-center gap-3", isCollapsed ? "justify-center px-0" : "justify-between")}>
                    {!isCollapsed && (
                        <div className="flex items-center gap-3 animate-fade-in">
                            <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/25 transition-transform duration-300 hover:scale-110">
                                <span className="material-symbols-outlined text-white text-xl">school</span>
                            </div>
                            <span className="font-display font-bold text-xl text-white tracking-wide">Learn<span className="text-neon-cyan">AI</span></span>
                        </div>
                    )}

                    <button
                        onClick={toggleSidebar}
                        className="text-slate-400 hover:text-white transition-all duration-300 p-2 hover:bg-white/5 rounded-lg hover:scale-110"
                    >
                        <span className="material-symbols-outlined">
                            {isCollapsed ? "menu_open" : "chevron_left"}
                        </span>
                    </button>
                </div>

                {/* Divider */}
                <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

                {/* Navigation Items - Centered vertically with generous spacing */}
                <nav className="flex-1 px-5 py-8 space-y-4 overflow-y-auto no-scrollbar flex flex-col justify-center">
                    {navItems.map((item, index) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={clsx(
                                    "flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                                    isCollapsed ? "justify-center" : "",
                                    isActive
                                        ? "bg-primary/20 text-white border border-primary/30 shadow-[0_0_20px_rgba(19,91,236,0.15)] scale-105"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent hover:scale-105 hover:border-white/10"
                                )}
                                style={{ animationDelay: `${index * 50}ms` }}
                                title={isCollapsed ? item.name : undefined}
                            >
                                {isActive && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-50 animate-pulse" />
                                )}
                                <span
                                    className={clsx(
                                        "material-symbols-outlined text-2xl z-10 transition-all duration-300",
                                        isActive && "font-variation-FILL text-neon-cyan drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]",
                                        !isActive && "group-hover:scale-125 group-hover:rotate-6"
                                    )}
                                >
                                    {item.icon}
                                </span>
                                {!isCollapsed && (
                                    <span className="font-semibold text-sm z-10 tracking-wide truncate transition-all duration-300 group-hover:translate-x-1">{item.name}</span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Divider */}
                <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

                {/* Footer - More bottom spacing */}
                <div className="px-5 pb-8 pt-6">
                    <div className={clsx(
                        "glass-button w-full flex items-center gap-3 px-3 py-3 rounded-2xl cursor-pointer group hover:border-primary/30 transition-all duration-300 hover:scale-105",
                        isCollapsed ? "justify-center" : ""
                    )}>
                        <div className="size-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 p-0.5 shadow-inner transition-transform duration-300 group-hover:scale-110">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCq_mjbahTGvIxoHcKRm-xfrM8woTz3a15X7ybKjfq3RKyXvYee0FBJwun05cal5EGpHKWrPsuwP_NLdQJNMY6-OocqDlVSe0qKrHPEae0hVoisml3KW6IpyAHukN6YYi341cEwkmo0mZ_8ho0BD3PvoeS_6F6C8qscjS6Qly09xYKWRWNH9ylQGyVnWx81UId2bX4FIRcyvWysTJ38ggsaaAuUv9RBAuMi9tY5pBgS74o8f1OC8lUJIw1LI2HkW3sG85JW_pweWaC8" alt="User" className="w-full h-full rounded-full object-cover" />
                        </div>
                        {!isCollapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold truncate text-white group-hover:text-neon-cyan transition-colors duration-300">Alex Rivera</p>
                                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Pro Member</p>
                            </div>
                        )}
                        {!isCollapsed && (
                            <span className="material-symbols-outlined text-slate-500 group-hover:text-white transition-all duration-300 text-sm group-hover:rotate-90">settings</span>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
}
