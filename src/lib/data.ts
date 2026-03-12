import type { Influencer, Community, Gotra, City } from "./types";

import influencersData from "../../data/influencers.json";
import communitiesData from "../../data/communities.json";
import gotrasData from "../../data/gotras.json";
import citiesData from "../../data/cities.json";

export const APP_STATS = {
  totalFamilies: "5,40,000+",
  communityCount: "400+",
  downloads: "16L+",
  rating: "4.69",
  ratingCount: "16000",
} as const;

const influencers = influencersData as Influencer[];
const communities = communitiesData as Community[];
const gotras = gotrasData as Gotra[];
const cities = citiesData as City[];

export function getAllInfluencers(): Influencer[] { return influencers; }
export function getInfluencerBySlug(slug: string): Influencer | undefined { return influencers.find((i) => i.slug === slug); }
export function getInfluencersBySamaj(samajSlug: string): Influencer[] { return influencers.filter((i) => i.samajSlug === samajSlug); }
export function getInfluencersByCity(citySlug: string): Influencer[] { return influencers.filter((i) => i.citySlug === citySlug); }
export function getInfluencersByGotra(gotraSlug: string): Influencer[] { return influencers.filter((i) => i.gotraSlug === gotraSlug); }

export function getAllCommunities(): Community[] { return communities; }
export function getCommunityBySlug(slug: string): Community | undefined { return communities.find((c) => c.slug === slug); }
export function getCommunitiesByCity(citySlug: string): Community[] { return communities.filter((c) => c.citySlugs?.includes(citySlug)); }
export function getCommunitiesByGotra(gotraSlug: string): Community[] { return communities.filter((c) => c.gotraSlugs?.includes(gotraSlug)); }

export function getAllGotras(): Gotra[] { return gotras; }
export function getGotraBySlug(slug: string): Gotra | undefined { return gotras.find((g) => g.slug === slug); }

export function getAllCities(): City[] { return cities; }
export function getCityBySlug(slug: string): City | undefined { return cities.find((c) => c.slug === slug); }

export function getFamilyCountForGotra(gotraSlug: string): number {
  return getCommunitiesByGotra(gotraSlug).reduce((sum, c) => sum + c.familyCount, 0);
}
export function getFamilyCountForCity(citySlug: string): number {
  return getCommunitiesByCity(citySlug).reduce((sum, c) => sum + c.familyCount, 0);
}
export function getGotraCountForCity(citySlug: string): number {
  const gotraSlugs = new Set<string>();
  getCommunitiesByCity(citySlug).forEach((c) => c.gotraSlugs?.forEach((g) => gotraSlugs.add(g)));
  return gotraSlugs.size;
}
