import Link from "next/link";
import type { City } from "@/lib/types";

export default function CityTag({ city }: { city: City }) {
  return (
    <Link href={`/city/${city.slug}`}
      className="inline-block bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm hover:bg-green-100 hover:text-green-700 transition-colors">
      {city.nameEn}
    </Link>
  );
}
