"use client";

import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const links = [
    { href: "/scheduler", label: "Scheduler" },
    { href: "/people", label: "People" },
    { href: "/activities", label: "Activities" },
  ];

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen bg-white text-blue-900`}
      >
        {/* Sidebar */}
        <nav className="w-60 bg-blue-900 text-white p-6 flex flex-col gap-6 sticky top-0 h-screen">
          <h1 className="text-3xl font-bold mb-8">Team Scheduler</h1>
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block px-4 py-3 rounded-lg font-semibold transition ${
                pathname === href
                  ? "bg-white text-blue-900"
                  : "hover:bg-blue-700 text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Main content */}
        <main className="flex-1 overflow-auto p-8 bg-white text-blue-900">
          {children}
        </main>
      </body>
    </html>
  );
}
