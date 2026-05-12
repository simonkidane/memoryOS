import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { StudySessionProvider } from "@/contexts/study-session-context";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MemoryOS - Your Brain Isn't Broken. Your Study Tools Are.",
  description: "AI-powered study tool for Gen Z students. Transform boring notes into TikTok-style cards, panic mode cram sheets, and personalized learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jakartaSans.variable} ${jakartaSans.className}`}>
        <StudySessionProvider>
          {children}
        </StudySessionProvider>
      </body>
    </html>
  );
}
