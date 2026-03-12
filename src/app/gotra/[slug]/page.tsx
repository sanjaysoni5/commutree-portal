import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllGotras,
  getGotraBySlug,
  getCommunitiesByGotra,
  getInfluencersByGotra,
  getCityBySlug,
  getFamilyCountForGotra,
} from "@/lib/data";
import { buildMetadata, getSiteUrl } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import DownloadCTA from "@/components/DownloadCTA";
import CommunityCard from "@/components/CommunityCard";
import CityTag from "@/components/CityTag";
import InfluencerCard from "@/components/InfluencerCard";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return getAllGotras().map((gotra) => ({ slug: gotra.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const gotra = getGotraBySlug(slug);
  if (!gotra) return {};

  const familyCount = getFamilyCountForGotra(slug);
  const title = gotra.kuldeviEn
    ? `${gotra.nameEn} Gotra — Kuldevi: ${gotra.kuldeviEn}`
    : `${gotra.nameEn} Gotra — Family Tree & Community`;

  const description =
    gotra.descriptionEn
      ? gotra.descriptionEn.slice(0, 160)
      : `${gotra.nameEn} gotra on CommuTree. ${familyCount > 0 ? `${familyCount.toLocaleString()}+ families` : "Connect families"} with digital family trees, matrimonial services, and community news.`;

  return buildMetadata({
    title,
    description,
    path: `/gotra/${slug}`,
  });
}

export default async function GotraPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const gotra = getGotraBySlug(slug);
  if (!gotra) notFound();

  const familyCount = getFamilyCountForGotra(slug);
  const communities = getCommunitiesByGotra(slug);
  const influencers = getInfluencersByGotra(slug);

  // Derive cities from communities
  const citySlugSet = new Set<string>();
  communities.forEach((c) => c.citySlugs?.forEach((cs) => citySlugSet.add(cs)));
  const cities = Array.from(citySlugSet)
    .map((cs) => getCityBySlug(cs))
    .filter(Boolean) as NonNullable<ReturnType<typeof getCityBySlug>>[];

  const siteUrl = getSiteUrl();

  // Thing schema
  const thingSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Thing",
    name: `${gotra.nameEn} Gotra`,
    alternateName: gotra.nameGu,
    description: gotra.descriptionEn,
    url: `${siteUrl}/gotra/${gotra.slug}`,
    ...(gotra.kuldeviEn && {
      additionalProperty: {
        "@type": "PropertyValue",
        name: "Kuldevi",
        value: gotra.kuldeviEn,
      },
    }),
  };

  // Internal linking fallback
  const allGotras = getAllGotras().filter((g) => g.slug !== slug);
  const relatedGotras = allGotras.slice(0, 3);
  const hasEnoughLinks =
    communities.length + influencers.length + cities.length >= 3;

  return (
    <>
      <JsonLd data={thingSchema} />

      <Breadcrumb
        items={[
          { name: "Gotras", href: "/gotra" },
          { name: gotra.nameEn, href: `/gotra/${gotra.slug}` },
        ]}
      />

      <h1 className="text-3xl font-bold text-gray-900 mb-1">
        {gotra.nameEn} Gotra
        {gotra.kuldeviEn && (
          <span className="text-green-700 text-2xl font-medium">
            {" "}— Kuldevi: {gotra.kuldeviEn}
          </span>
        )}
      </h1>

      {gotra.nameGu && (
        <p className="text-xl text-gray-600 mb-2" lang="gu">{gotra.nameGu}</p>
      )}

      {gotra.kuldeviGu && (
        <p className="text-sm text-gray-500 mb-4" lang="gu">
          કુળદેવી: {gotra.kuldeviGu}
        </p>
      )}

      {familyCount > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 my-4 inline-block">
          <span className="text-3xl font-bold text-green-700">
            {familyCount.toLocaleString()}+
          </span>
          <span className="text-gray-500 ml-2 text-sm">families</span>
        </div>
      )}

      {/* About section */}
      {(gotra.descriptionEn || gotra.descriptionGu) && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            About {gotra.nameEn} Gotra
          </h2>
          {gotra.descriptionEn && (
            <p className="text-gray-700 leading-relaxed mb-3">{gotra.descriptionEn}</p>
          )}
          {gotra.descriptionGu && (
            <p className="text-gray-600 leading-relaxed" lang="gu">
              {gotra.descriptionGu}
            </p>
          )}
        </section>
      )}

      {/* Communities list */}
      {communities.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Communities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {communities.map((c) => (
              <CommunityCard key={c.slug} community={c} />
            ))}
          </div>
        </section>
      )}

      {/* Cities */}
      {cities.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Cities</h2>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <CityTag key={city.slug} city={city} />
            ))}
          </div>
        </section>
      )}

      {/* Featured members */}
      {influencers.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Featured Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {influencers.map((inf) => (
              <InfluencerCard key={inf.slug} influencer={inf} />
            ))}
          </div>
        </section>
      )}

      <DownloadCTA
        text={`Connect with ${gotra.nameEn} Gotra on CommuTree`}
        subtext="Family Tree · Matrimony · Community News"
      />

      {/* Internal linking fallback for sparse data */}
      {!hasEnoughLinks && relatedGotras.length > 0 && (
        <section className="my-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Explore more gotras</h2>
          <div className="flex flex-wrap gap-3">
            {relatedGotras.map((g) => (
              <Link
                key={g.slug}
                href={`/gotra/${g.slug}`}
                className="text-green-700 hover:text-green-900 underline text-sm"
              >
                {g.nameEn}
              </Link>
            ))}
            <Link
              href="/gotra"
              className="text-green-700 hover:text-green-900 underline text-sm font-medium"
            >
              All Gotras →
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
