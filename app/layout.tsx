import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NexGen AI Solutions | Modernize Operations Through AI Automation",
  description: "Ultra-premium AI automation agency specializing in AI voice agents, CRM workflows, and high-performance web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-[#030303] text-white antialiased selection:bg-blue-500/30`}>
        {children}
      </body>
    </html>
  );
}
