import type { Metadata, Viewport } from "next";
import { SITES } from "@/types/site";

const { baseUrl, tagline: description, themeColor } = SITES.studio;
const title = "Rarestar Studio | Building String Theory Ads in Bengaluru";

export const viewport: Viewport = { themeColor };

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: baseUrl,
    title,
    description,
    siteName: "Rarestar Studio",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Rarestar Studio is building String Theory Ads in Bengaluru."
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@rarestarstudio",
    images: ["/twitter-image"]
  },
  alternates: {
    canonical: baseUrl
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.rarestar.studio#organization",
  name: "Rarestar Studio",
  legalName: "Rarestar Creative Studio LLP",
  url: baseUrl,
  description,
  logo: {
    "@type": "ImageObject",
    url: "https://www.rarestar.studio/brand/studio-lockup-red-bg.png",
    width: "2516",
    height: "631"
  },
  sameAs: [
    "https://twitter.com/rarestarstudio",
    "https://www.linkedin.com/company/rarestar-studio"
  ]
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
