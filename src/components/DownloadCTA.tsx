import { getPlayStoreUrl } from "@/lib/seo";

interface DownloadCTAProps { text?: string; subtext?: string; }

export default function DownloadCTA({
  text = "Download CommuTree",
  subtext = "Family Tree · Matrimony · Community News",
}: DownloadCTAProps) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center my-8">
      <h3 className="text-xl font-bold text-green-800 mb-2">{text}</h3>
      <p className="text-green-600 mb-4">{subtext}</p>
      <a href={getPlayStoreUrl()} target="_blank" rel="noopener noreferrer"
        className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors min-h-[48px]">
        Get it on Google Play
      </a>
    </div>
  );
}
