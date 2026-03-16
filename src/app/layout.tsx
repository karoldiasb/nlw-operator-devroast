import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dev Roast",
  description: "Paste your code. Get roasted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={jetbrainsMono.variable}>
      <body className="min-h-screen bg-page font-mono text-text-primary">
        {/* Navbar */}
        <header className="flex h-14 items-center justify-between border-b border-border-primary bg-page px-10">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-green">{">"}</span>
            <span className="text-lg font-medium text-text-primary">
              devroast
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/leaderboard"
              className="text-body text-text-secondary transition-colors hover:text-text-hover"
            >
              leaderboard
            </Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
