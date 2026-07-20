import type { Metadata } from "next";
import { Geist } from "next/font/google";

import ThemeProvider from "@/app/components/ThemeProvider";
import Navbar from "@/app/components/Navbar";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Angelo Lantican | Software Developer",
  description:
    "Software developer building reliable web applications, AI-powered tools, and cloud-ready systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.className} min-h-screen bg-white text-zinc-900 transition-colors duration-300 dark:bg-black dark:text-white`}
      >
        <ThemeProvider>
          <Navbar />

          <main className="pt-24">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
