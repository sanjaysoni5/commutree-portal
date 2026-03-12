import type { Metadata } from "next";

const SITE_NAME = "CommuTree";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://commutree-portal.vercel.app";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.commutree";

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = ogImage || `${SITE_URL}/api/og?title=${encodeURIComponent(title)}`;

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function getPlayStoreUrl(): string {
  return PLAY_STORE_URL;
}

export function getSiteUrl(): string {
  return SITE_URL;
}

export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}
