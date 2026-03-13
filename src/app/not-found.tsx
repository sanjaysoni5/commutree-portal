import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPlayStoreUrl } from "@/lib/seo";
import DownloadCTA from "@/components/DownloadCTA";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  const playStoreUrl = getPlayStoreUrl();

  return (
    <div className="text-center py-16">
      <Image
        src="/images/not-found.svg"
        alt="Person looking at a broken tree branch with a magnifying glass"
        width={192}
        height={192}
        className="mx-auto mb-6 object-contain"
        sizes="192px"
      />
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        Sorry, the page you are looking for does not exist or may have been moved.
        Try going back to the homepage or download the CommuTree app.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <Link
          href="/"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors min-h-[48px]"
        >
          Go Home
        </Link>
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-green-700 border-2 border-green-600 px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-colors min-h-[48px]"
        >
          Download App
        </a>
      </div>

      <DownloadCTA
        text="Get CommuTree App"
        subtext="Family Tree · Matrimony · Community News"
      />
    </div>
  );
}
