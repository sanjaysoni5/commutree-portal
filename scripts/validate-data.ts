import influencersData from "../data/influencers.json";
import communitiesData from "../data/communities.json";
import gotrasData from "../data/gotras.json";
import citiesData from "../data/cities.json";

interface ValidationError {
  file: string;
  message: string;
}

const errors: ValidationError[] = [];

function addError(file: string, message: string) {
  errors.push({ file, message });
  console.error(`  [ERROR] ${file}: ${message}`);
}

// ─── Duplicate slug checks ───────────────────────────────────────────────────

function checkDuplicateSlugs(
  data: Array<{ slug: string }>,
  label: string
): void {
  const seen = new Set<string>();
  for (const item of data) {
    if (seen.has(item.slug)) {
      addError(label, `Duplicate slug: "${item.slug}"`);
    }
    seen.add(item.slug);
  }
}

console.log("Checking for duplicate slugs...");
checkDuplicateSlugs(influencersData, "influencers.json");
checkDuplicateSlugs(communitiesData, "communities.json");
checkDuplicateSlugs(gotrasData, "gotras.json");
checkDuplicateSlugs(citiesData, "cities.json");

// ─── Required field checks ────────────────────────────────────────────────────

console.log("Checking required fields...");

for (const inf of influencersData) {
  const requiredFields = ["slug", "nameEn", "samajSlug", "citySlug", "category", "type"] as const;
  for (const field of requiredFields) {
    const value = inf[field as keyof typeof inf];
    if (value === undefined || value === null || value === "") {
      addError("influencers.json", `Influencer "${inf.slug}" missing required field: ${field}`);
    }
  }
  if (!Array.isArray(inf.videoIds) || inf.videoIds.length === 0) {
    addError("influencers.json", `Influencer "${inf.slug}" must have at least one videoId`);
  }
  const validCategories = ["charity", "business", "religious", "education", "community-leader", "achievement"];
  if (!validCategories.includes(inf.category)) {
    addError("influencers.json", `Influencer "${inf.slug}" has invalid category: "${inf.category}"`);
  }
  const validTypes = ["person", "organization"];
  if (!validTypes.includes(inf.type)) {
    addError("influencers.json", `Influencer "${inf.slug}" has invalid type: "${inf.type}"`);
  }
}

for (const community of communitiesData) {
  const requiredFields = ["slug", "nameEn", "familyCount"] as const;
  for (const field of requiredFields) {
    const value = community[field as keyof typeof community];
    if (value === undefined || value === null || value === "") {
      addError("communities.json", `Community "${community.slug}" missing required field: ${field}`);
    }
  }
  if (typeof community.familyCount !== "number" || community.familyCount < 0) {
    addError("communities.json", `Community "${community.slug}" has invalid familyCount: ${community.familyCount}`);
  }
}

for (const gotra of gotrasData) {
  const requiredFields = ["slug", "nameEn"] as const;
  for (const field of requiredFields) {
    const value = gotra[field as keyof typeof gotra];
    if (value === undefined || value === null || value === "") {
      addError("gotras.json", `Gotra "${gotra.slug}" missing required field: ${field}`);
    }
  }
}

for (const city of citiesData) {
  const requiredFields = ["slug", "nameEn", "state"] as const;
  for (const field of requiredFields) {
    const value = city[field as keyof typeof city];
    if (value === undefined || value === null || value === "") {
      addError("cities.json", `City "${city.slug}" missing required field: ${field}`);
    }
  }
}

// ─── Cross-reference checks ───────────────────────────────────────────────────

console.log("Checking cross-references...");

const communitySlugs = new Set(communitiesData.map((c) => c.slug));
const gotraSlugs = new Set(gotrasData.map((g) => g.slug));
const citySlugs = new Set(citiesData.map((c) => c.slug));
const influencerSlugs = new Set(influencersData.map((i) => i.slug));

// Validate influencer cross-references
for (const inf of influencersData) {
  if (!communitySlugs.has(inf.samajSlug)) {
    addError("influencers.json", `Influencer "${inf.slug}" references unknown samajSlug: "${inf.samajSlug}"`);
  }
  if (!citySlugs.has(inf.citySlug)) {
    addError("influencers.json", `Influencer "${inf.slug}" references unknown citySlug: "${inf.citySlug}"`);
  }
  if (inf.gotraSlug && inf.gotraSlug !== null && !gotraSlugs.has(inf.gotraSlug)) {
    addError("influencers.json", `Influencer "${inf.slug}" references unknown gotraSlug: "${inf.gotraSlug}"`);
  }
}

// Validate community cross-references
for (const community of communitiesData) {
  if (community.gotraSlugs) {
    for (const gSlug of community.gotraSlugs) {
      if (!gotraSlugs.has(gSlug)) {
        addError("communities.json", `Community "${community.slug}" references unknown gotraSlug: "${gSlug}"`);
      }
    }
  }
  if (community.citySlugs) {
    for (const cSlug of community.citySlugs) {
      if (!citySlugs.has(cSlug)) {
        addError("communities.json", `Community "${community.slug}" references unknown citySlug: "${cSlug}"`);
      }
    }
  }
  if (community.influencerSlugs) {
    for (const iSlug of community.influencerSlugs) {
      if (!influencerSlugs.has(iSlug)) {
        addError("communities.json", `Community "${community.slug}" references unknown influencerSlug: "${iSlug}"`);
      }
    }
  }
}

// ─── Results ─────────────────────────────────────────────────────────────────

console.log("");
if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} error(s).`);
  process.exit(1);
} else {
  console.log("Validation PASSED.");
  console.log(`  Influencers : ${influencersData.length}`);
  console.log(`  Communities : ${communitiesData.length}`);
  console.log(`  Gotras      : ${gotrasData.length}`);
  console.log(`  Cities      : ${citiesData.length}`);
  process.exit(0);
}
