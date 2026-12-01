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
    tagline: "String Theory Ads is a product of Rarestar Studio. We’re preparing a Bengaluru pilot for ads on screens in neighbourhood cafés and shops.",
    domain: "stringtheoryads.in",
    baseUrl: "https://stringtheoryads.in",
    themeColor: "#050030",
    icon: "/brand/string-theory-ads-mark.png"
  }
} as const;
