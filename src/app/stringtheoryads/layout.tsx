import type { Metadata, Viewport } from "next";
import { SITES } from "@/types/site";

const { baseUrl: siteUrl, tagline: description } = SITES.stringtheoryads;
const title = "String Theory Ads | Ambient media in Bengaluru";
const shareImage = {
  url: "/brand/string-theory-ambient.jpg",
  width: 1200,
  height: 630,
  alt: "Good ads belong somewhere. String Theory Ads is preparing a Bengaluru pilot."
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "String Theory Ads",
    locale: "en_IN",
    images: [shareImage]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage]
  },
  alternates: { canonical: siteUrl },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/brand/string-theory-ads-mark.png" }
};

export const viewport: Viewport = {
  themeColor: "#050030",
  width: "device-width",
  initialScale: 1
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "String Theory Ads",
  alternateName: "String Theory",
  url: siteUrl,
  description,
  publisher: {
    "@type": "Organization",
    name: "Rarestar Studio",
    url: "https://www.rarestar.studio"
  }
};

export default function StringTheoryAdsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
