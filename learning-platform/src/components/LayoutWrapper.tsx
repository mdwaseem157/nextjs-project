"use client";

import { useSidebar } from "@/components/SidebarProvider";
import { clsx } from "clsx";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const { isCollapsed } = useSidebar();

    return (
        <div
            className={clsx(
                "h-full transition-all duration-300 ease-in-out flex-1 w-full overflow-y-auto rounded-3xl no-scrollbar",
            )}
        >
            {children}
        </div>
    );
}
