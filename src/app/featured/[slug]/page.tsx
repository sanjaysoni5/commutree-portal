import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllInfluencers,
  getInfluencerBySlug,
  getInfluencersBySamaj,
  getCommunityBySlug,
  getCityBySlug,
  getGotraBySlug,
} from "@/lib/data";
import { buildMetadata, getYouTubeThumbnail, getSiteUrl } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import DownloadCTA from "@/components/DownloadCTA";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import InfluencerCard from "@/components/InfluencerCard";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return getAllInfluencers().map((influencer) => ({ slug: influencer.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const influencer = getInfluencerBySlug(slug);
  if (!influencer) return {};

  const community = getCommunityBySlug(influencer.samajSlug);
  const city = getCityBySlug(influencer.citySlug);

  const title = `${influencer.nameEn} — ${community?.nameEn ?? influencer.samajSlug}`;
  const description = influencer.bioEn
    ? influencer.bioEn.slice(0, 160)
    : `${influencer.nameEn} featured on CommuTree — ${community?.nameEn ?? ""} community, ${city?.nameEn ?? ""}.`;

  const ogImage =
    influencer.videoIds.length > 0
      ? getYouTubeThumbnail(influencer.videoIds[0])
      : undefined;

  return buildMetadata({
    title,
    description,
    path: `/featured/${slug}`,
    ogImage,
  });
}

export default async function InfluencerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const influencer = getInfluencerBySlug(slug);
  if (!influencer) notFound();

  const community = getCommunityBySlug(influencer.samajSlug);
  const city = getCityBySlug(influencer.citySlug);
  const gotra = influencer.gotraSlug ? getGotraBySlug(influencer.gotraSlug) : null;

  // Related influencers: same samaj first, fallback to any if fewer than 3
  const samajRelated = getInfluencersBySamaj(influencer.samajSlug).filter(
    (i) => i.slug !== influencer.slug
  );
  let related = samajRelated.slice(0, 3);
  if (related.length < 3) {
    const others = getAllInfluencers().filter(
      (i) => i.slug !== influencer.slug && !samajRelated.find((r) => r.slug === i.slug)
    );
    related = [...related, ...others].slice(0, 3);
  }

  const siteUrl = getSiteUrl();
  const primaryVideoId = influencer.videoIds[0];

  // Person/Organization schema
  const entitySchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": influencer.type === "organization" ? "Organization" : "Person",
    name: influencer.nameEn,
    alternateName: influencer.nameGu,
    description: influencer.bioEn,
    url: `${siteUrl}/featured/${influencer.slug}`,
    ...(community && {
      memberOf: {
        "@type": "Organization",
        name: community.nameEn,
        url: `${siteUrl}/samaj/${community.slug}`,
      },
    }),
  };

  // VideoObject schema
  const videoSchema: Record<string, unknown> = primaryVideoId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: `${influencer.nameEn} — CommuTree Featured`,
        description: influencer.bioEn ?? `${influencer.nameEn} featured on CommuTree`,
        thumbnailUrl: getYouTubeThumbnail(primaryVideoId),
        embedUrl: `https://www.youtube.com/embed/${primaryVideoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${primaryVideoId}`,
        uploadDate: "2024-01-01",
      }
    : {};

  return (
    <>
      <JsonLd data={entitySchema} />
      {primaryVideoId && <JsonLd data={videoSchema} />}

      <Breadcrumb
        items={[
          { name: "Featured", href: "/featured" },
          { name: influencer.nameEn, href: `/featured/${influencer.slug}` },
        ]}
      />

      <h1 className="text-3xl font-bold text-gray-900 mb-1">
        {influencer.nameEn}
        {community && (
          <span className="text-green-700"> — {community.nameEn}</span>
        )}
      </h1>

      {influencer.nameGu && (
        <p className="text-xl text-gray-600 mb-2">{influencer.nameGu}</p>
      )}

      <p className="text-sm text-gray-500 mb-6 capitalize">
        {city?.nameEn && <span>{city.nameEn}</span>}
        {city?.nameEn && influencer.category && <span> · </span>}
        {influencer.category && <span>{influencer.category.replace(/-/g, " ")}</span>}
      </p>

      {primaryVideoId && (
        <YouTubeEmbed
          videoId={primaryVideoId}
          title={`${influencer.nameEn} — CommuTree Featured`}
        />
      )}

      {/* Additional videos */}
      {influencer.videoIds.length > 1 && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {influencer.videoIds.slice(1).map((vid) => (
            <YouTubeEmbed
              key={vid}
              videoId={vid}
              title={`${influencer.nameEn} — Video`}
            />
          ))}
        </div>
      )}

      {/* About section */}
      {(influencer.bioEn || influencer.bioGu) && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">About</h2>
          {influencer.bioEn && (
            <p className="text-gray-700 leading-relaxed mb-3">{influencer.bioEn}</p>
          )}
          {influencer.bioGu && (
            <p className="text-gray-600 leading-relaxed" lang="gu">
              {influencer.bioGu}
            </p>
          )}
        </section>
      )}

      {/* Community links */}
      <section className="my-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Community</h2>
        <div className="flex flex-wrap gap-2">
          {community && (
            <a
              href={`/samaj/${community.slug}`}
              className="inline-block bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-green-200 transition-colors"
            >
              {community.nameEn}
              {community.nameGu && ` — ${community.nameGu}`}
            </a>
          )}
          {gotra && (
            <a
              href={`/gotra/${gotra.slug}`}
              className="inline-block bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
            >
              {gotra.nameEn} gotra
            </a>
          )}
          {city && (
            <a
              href={`/city/${city.slug}`}
              className="inline-block bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              {city.nameEn}
            </a>
          )}
        </div>
      </section>

      <DownloadCTA
        text="Connect with your samaj on CommuTree"
        subtext="Family Tree · Matrimony · Community News"
      />

      {/* Related influencers */}
      {related.length > 0 && (
        <section className="my-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            More Featured Members
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((r) => (
              <InfluencerCard key={r.slug} influencer={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
