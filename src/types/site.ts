export type SiteKey = "studio" | "stringtheoryads";

export interface SiteConfig {
  key: SiteKey;
  name: string;
  tagline: string;
  domain: string;
  baseUrl: string;
  themeColor: string;
  icon: string;
}

/** Canonical config for each public hostname. */
export const SITES: Record<SiteKey, SiteConfig> = {
  studio: {
    key: "studio",
    name: "Rarestar Studio",
    tagline: "Rarestar Studio is an independent venture in Bengaluru developing String Theory Ads for businesses that want to advertise on indoor screens.",
    domain: "rarestar.studio",
    baseUrl: "https://www.rarestar.studio",
    themeColor: "#f7f7f4",
    icon: "/icon.png"
  },
  stringtheoryads: {
    key: "stringtheoryads",
    name: "String Theory Ads",
    tagline: "Plan indoor screen campaigns around the places and moments that make your message matter. String Theory Ads is preparing a Bengaluru ambient media pilot.",
    domain: "stringtheoryads.in",
    baseUrl: "https://stringtheoryads.in",
    themeColor: "#050030",
    icon: "/brand/string-theory-ads-mark.png"
  }
} as const;
