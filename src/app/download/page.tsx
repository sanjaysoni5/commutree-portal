import type { Metadata } from "next";
import { getAllCommunities } from "@/lib/data";
import { buildMetadata, getPlayStoreUrl, getSiteUrl } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import StatsBar from "@/components/StatsBar";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Download CommuTree App",
  description:
    "Download CommuTree free on Google Play. Build your digital family tree, find verified matrimony matches, and stay connected with your samaj. 16L+ downloads, 4.69 rating.",
  path: "/download",
});

export default function DownloadPage() {
  const communities = getAllCommunities();
  const totalFamilies = communities.reduce((sum, c) => sum + c.familyCount, 0);
  const siteUrl = getSiteUrl();
  const playStoreUrl = getPlayStoreUrl();

  const stats = [
    { label: "Families", value: `${totalFamilies.toLocaleString()}+` },
    { label: "Communities", value: "400+" },
    { label: "Downloads", value: "16L+" },
    { label: "Play Store Rating", value: "4.69" },
  ];

  // JSON-LD: MobileApplication schema
  const mobileAppSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "CommuTree — આપણા સમાજ ની એપ",
    operatingSystem: "Android",
    applicationCategory: "SocialNetworkingApplication",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.69",
      ratingCount: "16000",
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
    featureList: [
      "Digital Family Tree (Parivaar Vriksh)",
      "Verified Matrimony Profiles",
      "Community News & Updates",
    ],
  };

  // JSON-LD: BreadcrumbList schema
  const breadcrumbSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Download",
        item: `${siteUrl}/download`,
      },
    ],
  };

  const features = [
    {
      title: "Digital Family Tree",
      subtitle: "Parivaar Vriksh",
      description:
        "Create and share your digital family tree. Connect with relatives across generations, preserve your family heritage, and discover your roots.",
    },
    {
      title: "Verified Matrimony",
      subtitle: "Rishte",
      description:
        "Find verified matrimony profiles within your samaj. Filter by gotra, city, education, and more. Trusted matches from known families.",
    },
    {
      title: "Community News",
      subtitle: "Samaj Samachar",
      description:
        "Stay updated with news, events, and announcements from your community. Never miss an important update from your samaj.",
    },
  ];

  return (
    <>
      <JsonLd data={mobileAppSchema} />
      <JsonLd data={breadcrumbSchema} />

      <Breadcrumb items={[{ name: "Download", href: "/download" }]} />

      {/* Hero */}
      <section className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Download CommuTree
        </h1>
        <p className="text-xl text-green-700 font-semibold mb-4" lang="gu">
          કોમ્યુટ્રી ડાઉનલોડ કરો
        </p>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Your samaj, your family tree, your rishte — all in one app.
          Free on Google Play.
        </p>
      </section>

      {/* Stats Bar */}
      <StatsBar stats={stats} />

      {/* Key Features */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-gray-200 rounded-xl p-6"
            >
              <h3 className="font-bold text-gray-900 text-lg mb-1">{feature.title}</h3>
              <p className="text-sm text-green-600 font-medium mb-3">{feature.subtitle}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Large Play Store Button */}
      <section className="bg-green-50 border border-green-200 rounded-xl p-8 text-center my-10">
        <h3 className="text-2xl font-bold text-green-800 mb-2">
          Get CommuTree Now
        </h3>
        <p className="text-green-600 mb-6">
          Family Tree · Matrimony · Community News
        </p>
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-colors min-h-[48px]"
        >
          Download Free on Google Play
        </a>
        <p className="text-sm text-gray-500 mt-4">
          16 Lakh+ downloads · 4.69 rating · Free
        </p>
      </section>
    </>
  );
}
