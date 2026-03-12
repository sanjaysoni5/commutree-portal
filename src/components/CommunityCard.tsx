import Link from "next/link";
import type { Community } from "@/lib/types";

export default function CommunityCard({ community }: { community: Community }) {
  return (
    <Link href={`/samaj/${community.slug}`}
      className="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-gray-900">{community.nameEn}</h3>
      {community.nameGu && <p className="text-sm text-gray-500">{community.nameGu}</p>}
      <p className="text-sm text-green-600 mt-2">{community.familyCount.toLocaleString()}+ families</p>
    </Link>
  );
}
