import type { Metadata } from "next";
import Link from "next/link";
import { getAllCommunities, getAllInfluencers, APP_STATS } from "@/lib/data";
import { buildMetadata, getPlayStoreUrl, getSiteUrl } from "@/lib/seo";
import StatsBar from "@/components/StatsBar";
import CommunityCard from "@/components/CommunityCard";
import InfluencerCard from "@/components/InfluencerCard";
import DownloadCTA from "@/components/DownloadCTA";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Digital Family Tree & Matrimony for 400+ Communities",
  description: "Digital Family Tree & Matrimony for 400+ Communities. Build your parivaar vriksh, find verified rishte, and connect with your samaj.",
  path: "/",
});

export default function HomePage() {
  const communities = getAllCommunities();
  const influencers = getAllInfluencers();
  const featuredInfluencers = influencers.slice(0, 6);

  const totalFamilies = communities.reduce((sum, c) => sum + c.familyCount, 0);
  const siteUrl = getSiteUrl();
  const playStoreUrl = getPlayStoreUrl();

  const stats = [
    { label: "Families", value: `${totalFamilies.toLocaleString()}+` },
    { label: "Communities", value: APP_STATS.communityCount },
    { label: "Downloads", value: APP_STATS.downloads },
    { label: "Play Store Rating", value: APP_STATS.rating },
  ];

  // JSON-LD: WebSite schema
  const webSiteSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CommuTree",
    alternateName: "કોમ્યુટ્રી",
    url: siteUrl,
    description:
      "Digital Family Tree & Matrimony for 400+ Communities. Build your parivaar vriksh, find verified rishte, and connect with your samaj.",
    inLanguage: ["en", "gu"],
  };

  // JSON-LD: Organization schema
  const organizationSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CommuTree",
    url: siteUrl,
    description:
      "CommuTree connects 400+ Indian communities with digital family trees, matrimonial services, and community news.",
    sameAs: [playStoreUrl],
  };

  // JSON-LD: MobileApplication schema
  const mobileAppSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "CommuTree — આપણા સમાજ ની એપ",
    operatingSystem: "Android",
    applicationCategory: "SocialNetworkingApplication",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: APP_STATS.rating,
      ratingCount: APP_STATS.ratingCount,
      bestRating: "5",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    installUrl: playStoreUrl,
    description:
      "Build your digital family tree (parivaar vriksh), find verified matrimony matches (rishte), and stay connected with your samaj.",
  };

  return (
    <>
      <JsonLd data={webSiteSchema} />
      <JsonLd data={organizationSchema} />
      <JsonLd data={mobileAppSchema} />

      {/* Hero Section */}
      <section className="text-center py-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          CommuTree
        </h1>
        <p className="text-2xl md:text-3xl text-green-700 font-semibold mb-4" lang="gu">
          આપણા સમાજ ની એપ
        </p>
        <h2 className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6">
          Digital Family Tree &amp; Matrimony for 400+ Indian Communities.
          Build your parivaar vriksh, find verified rishte, and connect with your samaj.
        </h2>
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-green-700 transition-colors min-h-[48px]"
        >
          Download Free on Google Play
        </a>
      </section>

      {/* Stats Bar */}
      <StatsBar stats={stats} />

      {/* Communities Grid */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Communities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communities.map((community) => (
            <CommunityCard key={community.slug} community={community} />
          ))}
        </div>
      </section>

      {/* Featured Influencers Grid */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Featured Members &amp; Organizations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredInfluencers.map((influencer) => (
            <InfluencerCard key={influencer.slug} influencer={influencer} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">1</div>
            <h3 className="font-semibold text-gray-900 mb-2">Download the App</h3>
            <p className="text-sm text-gray-600">
              Get CommuTree free from Google Play Store. Sign up with your mobile number.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">2</div>
            <h3 className="font-semibold text-gray-900 mb-2">Build Your Family Tree</h3>
            <p className="text-sm text-gray-600">
              Create your digital parivaar vriksh. Add family members, connect generations, and preserve your heritage.
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">3</div>
            <h3 className="font-semibold text-gray-900 mb-2">Connect with Your Samaj</h3>
            <p className="text-sm text-gray-600">
              Find verified rishte, read community news, and stay connected with your samaj across India.
            </p>
          </div>
        </div>
      </section>

      {/* Champion Recruitment Teaser */}
      <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 my-10 text-center">
        <h2 className="text-xl font-bold text-amber-800 mb-2">
          Become a CommuTree Champion
        </h2>
        <p className="text-amber-700 mb-4 max-w-xl mx-auto">
          Help your samaj go digital. Get a verified badge, free premium features,
          and recognition as your community&apos;s digital leader.
        </p>
        <Link
          href="/champion"
          className="inline-block bg-amber-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-amber-700 transition-colors min-h-[48px]"
        >
          Learn More About Champions
        </Link>
      </section>

      {/* Download CTA */}
      <DownloadCTA
        text="Join 16 Lakh+ Families on CommuTree"
        subtext="Family Tree · Matrimony · Community News"
      />
    </>
  );
}
