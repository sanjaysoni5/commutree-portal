import Link from "next/link";
import type { Gotra } from "@/lib/types";

export default function GotraCard({ gotra }: { gotra: Gotra }) {
  return (
    <Link href={`/gotra/${gotra.slug}`}
      className="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-gray-900">{gotra.nameEn}</h3>
      {gotra.kuldeviEn && <p className="text-sm text-gray-500">{gotra.kuldeviEn}</p>}
    </Link>
  );
}
