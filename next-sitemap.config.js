/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://commutree-portal.vercel.app",
  generateRobotsTxt: false, // We maintain our own robots.txt
  changefreq: "weekly",
  priority: 0.6,
  sitemapSize: 5000,
  additionalPaths: async () => {
    const influencers = require("./data/influencers.json");
    const communities = require("./data/communities.json");
    const gotras = require("./data/gotras.json");
    const cities = require("./data/cities.json");

    const paths = [];

    // Homepage
    paths.push({
      loc: "/",
      changefreq: "daily",
      priority: 1.0,
      lastmod: new Date().toISOString(),
    });

    // Samaj pages
    for (const community of communities) {
      paths.push({
        loc: `/samaj/${community.slug}`,
        changefreq: "weekly",
        priority: 0.8,
        lastmod: new Date().toISOString(),
      });
    }

    // Featured influencer pages
    for (const influencer of influencers) {
      paths.push({
        loc: `/featured/${influencer.slug}`,
        changefreq: "weekly",
        priority: 0.6,
        lastmod: new Date().toISOString(),
      });
    }

    // Gotra pages
    for (const gotra of gotras) {
      paths.push({
        loc: `/gotra/${gotra.slug}`,
        changefreq: "weekly",
        priority: 0.6,
        lastmod: new Date().toISOString(),
      });
    }

    // City pages
    for (const city of cities) {
      paths.push({
        loc: `/city/${city.slug}`,
        changefreq: "weekly",
        priority: 0.6,
        lastmod: new Date().toISOString(),
      });
    }

    // Champion page
    paths.push({
      loc: "/champion",
      changefreq: "weekly",
      priority: 0.5,
      lastmod: new Date().toISOString(),
    });

    // Download page
    paths.push({
      loc: "/download",
      changefreq: "weekly",
      priority: 0.5,
      lastmod: new Date().toISOString(),
    });

    return paths;
  },
};

module.exports = config;
