"use client";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <main className="panel rounded-[1.5rem] w-full min-w-0 h-full overflow-y-auto overflow-x-hidden px-4 py-5 md:px-8 md:py-8">
      {children}
    </main>
  );
}
