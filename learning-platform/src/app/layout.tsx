import type { Metadata } from "next";
import "./globals.css";
import { SidebarProvider } from "@/components/SidebarProvider";
import { SelectedUserProvider } from "@/components/SelectedUserProvider";
import { LayoutWrapper } from "@/components/LayoutWrapper";
import { Navigation } from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Learning Platform",
  description: "AI-powered learning and compliance workspace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SidebarProvider>
          <SelectedUserProvider>
            <div className="app-shell">
              <Navigation />
              <LayoutWrapper>{children}</LayoutWrapper>
            </div>
          </SelectedUserProvider>
        </SidebarProvider>
      </body>
    </html>
  );
}
