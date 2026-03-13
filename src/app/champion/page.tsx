import type { Metadata } from "next";
import Image from "next/image";
import { getAllCommunities } from "@/lib/data";
import { buildMetadata, getPlayStoreUrl, getSiteUrl } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import CommunityCard from "@/components/CommunityCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Become a CommuTree Champion",
  description:
    "Help your samaj go digital. Become a CommuTree Champion and earn a verified badge, free premium features, milestone rewards, and community recognition.",
  path: "/champion",
});

export default function ChampionPage() {
  const communities = getAllCommunities();
  const siteUrl = getSiteUrl();
  const playStoreUrl = getPlayStoreUrl();

  // JSON-LD: WebPage schema
  const webPageSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Become a CommuTree Champion",
    description:
      "Help your samaj go digital. Become a CommuTree Champion and earn a verified badge, free premium features, milestone rewards, and community recognition.",
    url: `${siteUrl}/champion`,
    isPartOf: {
      "@type": "WebSite",
      name: "CommuTree",
      url: siteUrl,
    },
  };

  const benefits = [
    {
      title: "Verified Badge",
      description:
        "Get a verified champion badge on your profile, visible to all community members.",
      image: "/images/champion-verified.svg",
      alt: "Golden verified badge on a user profile card",
    },
    {
      title: "Free Premium Features",
      description:
        "Access premium matrimonial features, priority listing, and advanced family tree tools at no cost.",
      image: "/images/champion-premium.svg",
      alt: "Premium crown with unlocked family tree features",
    },
    {
      title: "Milestone Rewards",
      description:
        "Earn rewards as you help more families join. Unlock benefits at every milestone.",
      image: "/images/champion-milestones.svg",
      alt: "Progress bar with milestone trophies and rewards",
    },
    {
      title: "Community Recognition",
      description:
        "Be recognized as your samaj's digital leader. Get featured on the CommuTree portal.",
      image: "/images/champion-recognition.svg",
      alt: "Person celebrated on a podium by community members",
    },
  ];

  const steps = [
    {
      step: 1,
      title: "Download CommuTree",
      description:
        "Get the app from Google Play Store and create your account with your mobile number.",
    },
    {
      step: 2,
      title: "Apply as Champion",
      description:
        "Go to the Champion section in the app, select your samaj, and submit your application.",
    },
    {
      step: 3,
      title: "Start Growing Your Samaj",
      description:
        "Invite families, help them build family trees, and watch your community grow digitally.",
    },
  ];

  return (
    <>
      <JsonLd data={webPageSchema} />

      <Breadcrumb items={[{ name: "Become a Champion", href: "/champion" }]} />

      {/* Hero */}
      <section className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-amber-800 mb-2">
          Become a CommuTree Champion
        </h1>
        <p className="text-xl text-amber-600 font-semibold mb-4" lang="gu">
          કોમ્યુટ્રી ચેમ્પિયન બનો
        </p>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Help your samaj go digital. As a CommuTree Champion, you lead your community&apos;s
          digital transformation and earn exclusive rewards.
        </p>
      </section>

      {/* What is a Champion */}
      <section className="my-8 bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          What is a CommuTree Champion?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          A CommuTree Champion is a community leader who helps their samaj go digital.
          Champions invite families to join CommuTree, help them build their digital family
          trees (parivaar vriksh), and ensure the community stays connected. In return,
          Champions receive exclusive benefits, recognition, and rewards.
        </p>
      </section>

      {/* Benefits Grid */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Champion Benefits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-amber-50 border border-amber-200 rounded-xl p-5"
            >
              <div className="flex items-start gap-4">
                <Image
                  src={benefit.image}
                  alt={benefit.alt}
                  width={48}
                  height={48}
                  className="flex-shrink-0 w-12 h-12 object-contain"
                />
                <div>
                  <h3 className="font-semibold text-amber-800 mb-1">{benefit.title}</h3>
                  <p className="text-sm text-amber-700">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-white border border-gray-200 rounded-xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-amber-600 mb-2">{s.step}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Communities Looking for Champions */}
      <section className="my-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Communities Looking for Champions
        </h2>
        <p className="text-gray-600 mb-4">
          These communities need active champions to help families go digital.
          Pick your samaj and start making an impact.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communities.map((community) => (
            <CommunityCard key={community.slug} community={community} />
          ))}
        </div>
      </section>

      {/* Play Store CTA */}
      <section className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center my-10">
        <h2 className="text-xl font-bold text-amber-800 mb-2">
          Ready to Lead Your Samaj?
        </h2>
        <p className="text-amber-700 mb-4">
          Download CommuTree and apply to become a Champion today.
        </p>
        <a
          href={playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-amber-600 text-white px-8 py-3 rounded-full font-bold hover:bg-amber-700 transition-colors min-h-[48px]"
        >
          Get it on Google Play
        </a>
      </section>
    </>
  );
}
