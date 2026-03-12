import Image from "next/image";
import Link from "next/link";
import type { Influencer } from "@/lib/types";
import { getYouTubeThumbnail } from "@/lib/seo";

export default function InfluencerCard({ influencer }: { influencer: Influencer }) {
  return (
    <Link href={`/featured/${influencer.slug}`}
      className="block bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative aspect-video">
        <Image src={getYouTubeThumbnail(influencer.videoIds[0])}
          alt={`${influencer.nameEn} — featured on CommuTree`}
          fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{influencer.nameEn}</h3>
        <p className="text-xs text-gray-500 mt-1 capitalize">{influencer.category}</p>
      </div>
    </Link>
  );
}
