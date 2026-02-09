import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Learning & IT Compliance Platform",
  description: "Cross-platform AI-powered learning and IT compliance platform for employees",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

import { SidebarProvider } from "@/components/SidebarProvider";
import { LayoutWrapper } from "@/components/LayoutWrapper";
import { Navigation } from "@/components/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased text-slate-100 selection:bg-primary/30`}
      >
        <SidebarProvider>
          <SidebarProvider>
            <div className="flex h-screen overflow-hidden p-4 gap-6">
              <Navigation />
              <LayoutWrapper>
                {children}
              </LayoutWrapper>
            </div>
          </SidebarProvider>
        </SidebarProvider>
      </body>
    </html>
  );
}
