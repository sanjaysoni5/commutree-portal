export type InfluencerCategory =
  | "charity"
  | "business"
  | "religious"
  | "education"
  | "community-leader"
  | "achievement";

export type InfluencerType = "person" | "organization";

export interface Influencer {
  slug: string;
  nameEn: string;
  nameGu?: string;
  bioEn?: string;
  bioGu?: string;
  videoIds: string[];
  samajSlug: string;
  gotraSlug?: string | null;
  citySlug: string;
  category: InfluencerCategory;
  type: InfluencerType;
}

export interface Community {
  slug: string;
  nameEn: string;
  nameGu?: string;
  descriptionEn?: string;
  descriptionGu?: string;
  familyCount: number;
  gotraSlugs?: string[];
  citySlugs?: string[];
  influencerSlugs?: string[];
  matrimonyProfileCount?: number;
  isJain?: boolean;
}

export interface Gotra {
  slug: string;
  nameEn: string;
  nameGu?: string;
  kuldeviEn?: string;
  kuldeviGu?: string;
  descriptionEn?: string;
  descriptionGu?: string;
}

export interface City {
  slug: string;
  nameEn: string;
  nameGu?: string;
  state: string;
}
