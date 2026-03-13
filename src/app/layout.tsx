import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Demo Client App",
  description: "Simulation of a partner application integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <div className="min-h-screen bg-white">
            <header className="border-b border-slate-100 py-4 px-6 bg-white sticky top-0 z-50 shadow-sm">
              <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-blue-600 rounded-lg"></div>
                  <span className="text-xl font-bold text-slate-900 tracking-tight">TravelHealth Demo</span>
                </div>
                <nav className="flex items-center space-x-6 text-sm font-medium text-slate-600">
                  <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
                  <Link href="/subscription" className="hover:text-blue-600 transition-colors">Subscription</Link>
                  <Link href="/claims" className="hover:text-blue-600 transition-colors">Claims</Link>
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-all shadow-sm">My Account</button>
                </nav>
              </div>
            </header>
            <main>
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
