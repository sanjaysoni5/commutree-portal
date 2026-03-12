import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllCities,
  getCityBySlug,
  getCommunitiesByCity,
  getInfluencersByCity,
  getFamilyCountForCity,
  getGotraCountForCity,
} from "@/lib/data";
import { buildMetadata, getSiteUrl } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import DownloadCTA from "@/components/DownloadCTA";
import StatsBar from "@/components/StatsBar";
import CommunityCard from "@/components/CommunityCard";
import InfluencerCard from "@/components/InfluencerCard";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return getAllCities().map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  const familyCount = getFamilyCountForCity(slug);
  const communities = getCommunitiesByCity(slug);

  const title = `${city.nameEn} — Gujarati & Indian Communities`;
  const description = `${city.nameEn}, ${city.state} on CommuTree. ${familyCount > 0 ? `${familyCount.toLocaleString()}+ families` : "Families"} from ${communities.length} communities connected with digital family trees and matrimonial services.`;

  return buildMetadata({
    title,
    description,
    path: `/city/${slug}`,
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  const familyCount = getFamilyCountForCity(slug);
  const gotraCount = getGotraCountForCity(slug);
  const communities = getCommunitiesByCity(slug);
  const influencers = getInfluencersByCity(slug);

  const siteUrl = getSiteUrl();

  // Place schema
  const placeSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: city.nameEn,
    alternateName: city.nameGu,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: city.state,
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
    url: `${siteUrl}/city/${city.slug}`,
  };

  // ItemList schema for communities
  const itemListSchema: Record<string, unknown> =
    communities.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Communities in ${city.nameEn}`,
          itemListElement: communities.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.nameEn,
            url: `${siteUrl}/samaj/${c.slug}`,
          })),
        }
      : {};

  // Stats bar
  const stats = [
    ...(familyCount > 0
      ? [{ label: "Families", value: `${familyCount.toLocaleString()}+` }]
      : []),
    { label: "Communities", value: String(communities.length) },
    ...(gotraCount > 0 ? [{ label: "Gotras", value: String(gotraCount) }] : []),
  ];

  // Internal linking fallback
  const allCities = getAllCities().filter((c) => c.slug !== slug);
  const relatedCities = allCities.slice(0, 3);
  const hasEnoughLinks = communities.length + influencers.length >= 3;

  return (
    <>
      <JsonLd data={placeSchema} />
      {communities.length > 0 && <JsonLd data={itemListSchema} />}

      <Breadcrumb
        items={[
          { name: "Cities", href: "/city" },
          { name: city.nameEn, href: `/city/${city.slug}` },
        ]}
      />

      <h1 className="text-3xl font-bold text-gray-900 mb-1">{city.nameEn}</h1>
      {city.nameGu && (
        <p className="text-xl text-gray-600 mb-1" lang="gu">{city.nameGu}</p>
      )}
      <p className="text-sm text-gray-500 mb-4">{city.state}, India</p>

      {stats.length > 0 && <StatsBar stats={stats} />}

      {/* Communities grid */}
      {communities.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Communities in {city.nameEn}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {communities.map((c) => (
              <CommunityCard key={c.slug} community={c} />
            ))}
          </div>
        </section>
      )}

      {/* Featured members */}
      {influencers.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Featured Members from {city.nameEn}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {influencers.map((inf) => (
              <InfluencerCard key={inf.slug} influencer={inf} />
            ))}
          </div>
        </section>
      )}

      <DownloadCTA
        text={`Join your ${city.nameEn} community on CommuTree`}
        subtext="Family Tree · Matrimony · Community News"
      />

      {/* Internal linking fallback for sparse data */}
      {!hasEnoughLinks && relatedCities.length > 0 && (
        <section className="my-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Explore more cities
          </h2>
          <div className="flex flex-wrap gap-3">
            {relatedCities.map((c) => (
              <Link
                key={c.slug}
                href={`/city/${c.slug}`}
                className="text-green-700 hover:text-green-900 underline text-sm"
              >
                {c.nameEn}
              </Link>
            ))}
            <Link
              href="/city"
              className="text-green-700 hover:text-green-900 underline text-sm font-medium"
            >
              All Cities →
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
