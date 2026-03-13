import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getAllCommunities,
  getCommunityBySlug,
  getGotraBySlug,
  getCityBySlug,
  getInfluencerBySlug,
} from "@/lib/data";
import { buildMetadata, getSiteUrl } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import DownloadCTA from "@/components/DownloadCTA";
import StatsBar from "@/components/StatsBar";
import GotraCard from "@/components/GotraCard";
import CityTag from "@/components/CityTag";
import InfluencerCard from "@/components/InfluencerCard";
import ChampionSection from "@/components/ChampionSection";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return getAllCommunities().map((community) => ({ slug: community.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);
  if (!community) return {};

  const title = `${community.nameEn} — Digital Family Tree & Matrimony`;
  const description =
    community.descriptionEn
      ? community.descriptionEn.slice(0, 160)
      : `${community.nameEn} community on CommuTree. ${community.familyCount.toLocaleString()}+ families connected with digital family trees, matrimonial services, and community news.`;

  return buildMetadata({
    title,
    description,
    path: `/samaj/${slug}`,
  });
}

export default async function SamajPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);
  if (!community) notFound();

  const gotras = (community.gotraSlugs ?? [])
    .map((s) => getGotraBySlug(s))
    .filter(Boolean) as NonNullable<ReturnType<typeof getGotraBySlug>>[];

  const cities = (community.citySlugs ?? [])
    .map((s) => getCityBySlug(s))
    .filter(Boolean) as NonNullable<ReturnType<typeof getCityBySlug>>[];

  const influencers = (community.influencerSlugs ?? [])
    .map((s) => getInfluencerBySlug(s))
    .filter(Boolean) as NonNullable<ReturnType<typeof getInfluencerBySlug>>[];

  const siteUrl = getSiteUrl();

  // Organization schema
  const orgSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: community.nameEn,
    alternateName: community.nameGu,
    description: community.descriptionEn,
    url: `${siteUrl}/samaj/${community.slug}`,
  };

  // ItemList schema for gotras/influencers
  const itemListItems: Record<string, unknown>[] = [
    ...gotras.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.nameEn,
      url: `${siteUrl}/gotra/${g.slug}`,
    })),
    ...influencers.map((inf, i) => ({
      "@type": "ListItem",
      position: gotras.length + i + 1,
      name: inf.nameEn,
      url: `${siteUrl}/featured/${inf.slug}`,
    })),
  ];

  const itemListSchema: Record<string, unknown> =
    itemListItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${community.nameEn} — Gotras and Featured Members`,
          itemListElement: itemListItems,
        }
      : {};

  // Stats bar
  const stats = [
    { label: "Families", value: `${community.familyCount.toLocaleString()}+` },
    ...(gotras.length > 0 ? [{ label: "Gotras", value: String(gotras.length) }] : []),
    ...(cities.length > 0 ? [{ label: "Cities", value: String(cities.length) }] : []),
    ...(community.matrimonyProfileCount && community.matrimonyProfileCount > 0
      ? [{ label: "Matrimony", value: `${community.matrimonyProfileCount.toLocaleString()}+` }]
      : []),
  ];

  // Internal linking fallback
  const allCommunities = getAllCommunities().filter((c) => c.slug !== slug);
  const relatedLinks = allCommunities.slice(0, 3);

  return (
    <>
      <JsonLd data={orgSchema} />
      {itemListItems.length > 0 && <JsonLd data={itemListSchema} />}

      <Breadcrumb
        items={[
          { name: "Communities", href: "/samaj" },
          { name: community.nameEn, href: `/samaj/${community.slug}` },
        ]}
      />

      <h1 className="text-3xl font-bold text-gray-900 mb-1">{community.nameEn}</h1>
      {community.nameGu && (
        <p className="text-xl text-gray-600 mb-4" lang="gu">{community.nameGu}</p>
      )}

      <StatsBar stats={stats} />

      {/* About section */}
      {(community.descriptionEn || community.descriptionGu) && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">About {community.nameEn}</h2>
          {community.descriptionEn && (
            <p className="text-gray-700 leading-relaxed mb-3">{community.descriptionEn}</p>
          )}
          {community.descriptionGu && (
            <p className="text-gray-600 leading-relaxed" lang="gu">
              {community.descriptionGu}
            </p>
          )}
        </section>
      )}

      {/* Family Tree Example */}
      <section className="my-8">
        <Image
          src="/images/family-tree-demo.jpg"
          alt="Example: Chheda family tree on CommuTree"
          width={1600}
          height={1120}
          className="w-full h-auto rounded-xl shadow-md"
          sizes="(max-width: 768px) 100vw, 800px"
        />
        <p className="text-sm text-gray-500 mt-2 text-center">
          Example: Chheda family tree on CommuTree
        </p>
      </section>

      {/* Gotras grid */}
      {gotras.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Gotras</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {gotras.map((g) => (
              <GotraCard key={g.slug} gotra={g} />
            ))}
          </div>
        </section>
      )}

      {/* Cities grid */}
      {cities.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            {community.nameEn} Across India
          </h2>
          <div className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <CityTag key={c.slug} city={c} />
            ))}
          </div>
        </section>
      )}

      {/* Featured influencers */}
      {influencers.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Featured Members & Organizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {influencers.map((inf) => (
              <InfluencerCard key={inf.slug} influencer={inf} />
            ))}
          </div>
        </section>
      )}

      {/* Matrimony section */}
      {community.matrimonyProfileCount && community.matrimonyProfileCount > 0 ? (
        <section className="my-8 bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Matrimony in {community.nameEn}
          </h2>
          <p className="text-gray-600 mb-4">
            {community.matrimonyProfileCount.toLocaleString()}+ verified matrimony profiles
            from {community.nameEn} families. Find verified rishte within your samaj.
          </p>
          <DownloadCTA
            text="Find Rishte in your Samaj"
            subtext={`${community.matrimonyProfileCount.toLocaleString()}+ verified profiles from ${community.nameEn}`}
          />
        </section>
      ) : null}

      <ChampionSection samajName={community.nameEn} />

      <DownloadCTA
        text={`Join ${community.nameEn} on CommuTree`}
        subtext="Build your parivaar vriksh, find verified rishte, connect with your samaj"
      />

      {/* Internal linking fallback */}
      {relatedLinks.length > 0 && (
        <section className="my-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Explore more communities
          </h2>
          <div className="flex flex-wrap gap-3">
            {relatedLinks.map((c) => (
              <Link
                key={c.slug}
                href={`/samaj/${c.slug}`}
                className="text-green-700 hover:text-green-900 underline text-sm"
              >
                {c.nameEn}
              </Link>
            ))}
            <Link
              href="/samaj"
              className="text-green-700 hover:text-green-900 underline text-sm font-medium"
            >
              All Communities →
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
