import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PlayStoreBanner from "@/components/PlayStoreBanner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "CommuTree — આપણા સમાજ ની એપ",
    template: "%s | CommuTree",
  },
  description:
    "Digital Family Tree & Matrimony for 400+ Communities. Build your parivaar vriksh, find verified rishte, and connect with your samaj.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://commutree-portal.vercel.app"
  ),
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 pb-16`}>
        <header className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <a href="/" className="text-xl font-bold text-green-700">
              CommuTree
            </a>
            <nav className="hidden md:flex gap-6 text-sm text-gray-600">
              <a href="/download" className="hover:text-green-600">Download</a>
              <a href="/champion" className="hover:text-green-600">Become a Champion</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
        <PlayStoreBanner />
      </body>
    </html>
  );
}
