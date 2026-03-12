import Link from "next/link";

export default function ChampionSection({ samajName }: { samajName: string }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 my-8">
      <h2 className="text-xl font-bold text-amber-800 mb-2">
        Become a CommuTree Champion for {samajName}
      </h2>
      <p className="text-amber-700 mb-4">
        Help your samaj go digital. As a CommuTree Champion, you get a verified badge, free premium matrimonial features, and recognition as your community&apos;s digital leader.
      </p>
      <Link href="/champion"
        className="inline-block bg-amber-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-amber-700 transition-colors min-h-[48px]">
        Learn More
      </Link>
    </div>
  );
}
