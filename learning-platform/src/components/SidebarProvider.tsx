"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface SidebarContextType {
    isCollapsed: boolean;
    toggleSidebar: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    // Optional: Persist state to local storage
    useEffect(() => {
        const savedState = localStorage.getItem("sidebarCollapsed");
        if (savedState) {
            // setIsCollapsed(JSON.parse(savedState)); // causing hydration issues if not careful, keeping simple for now
        }
    }, []);

    const toggleSidebar = () => {
        setIsCollapsed((prev) => !prev);
        // localStorage.setItem("sidebarCollapsed", JSON.stringify(!isCollapsed));
    };

    return (
        <SidebarContext.Provider value={{ isCollapsed, toggleSidebar }}>
            {children}
        </SidebarContext.Provider>
    );
}

export function useSidebar() {
    const context = useContext(SidebarContext);
    if (context === undefined) {
        throw new Error("useSidebar must be used within a SidebarProvider");
    }
    return context;
}
