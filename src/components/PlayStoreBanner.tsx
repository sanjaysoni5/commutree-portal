import { getPlayStoreUrl } from "@/lib/seo";

export default function PlayStoreBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-green-600 text-white px-4 py-2 flex items-center justify-between md:justify-center md:gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">CommuTree App</span>
        <span className="hidden md:inline text-sm opacity-80">— Family Tree, Matrimony &amp; Community</span>
      </div>
      <a href={getPlayStoreUrl()} target="_blank" rel="noopener noreferrer"
        className="bg-white text-green-700 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-green-50 transition-colors min-h-[48px] flex items-center">
        Download
      </a>
    </div>
  );
}
