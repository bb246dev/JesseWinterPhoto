import type { Metadata } from "next";

const siteName = "Jesse Winter";
const siteUrl = "https://jessewinter.com";
const logoUrl =
  "http://static1.squarespace.com/static/53ed5dcde4b052f838490816/t/5f1af594640246178b677fb0/1595602328872/JWP_Rockwell+Logo.png?format=1500w";

export const homeDescription =
  "Jesse Winter is a New York City-based photographer working largely in portrait photography. His work extends across genres, including editorial, documentary, commercial, and environmental.";

export function homeMetadata(): Metadata {
  return {
    title: {
      absolute: siteName,
    },
    description: homeDescription,
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      siteName,
      title: siteName,
      url: siteUrl,
      type: "website",
      description: homeDescription,
      images: [
        {
          url: logoUrl,
          width: 1500,
          height: 222,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: siteName,
      url: siteUrl,
      description: homeDescription,
      images: [logoUrl],
    },
    other: {
      "itemprop:name": siteName,
      "itemprop:url": siteUrl,
      "itemprop:description": homeDescription,
      "itemprop:thumbnailUrl": logoUrl,
      "itemprop:image": logoUrl,
    },
  };
}

export function pageMetadata({
  path,
  title,
  description = "",
}: {
  path: string;
  title: string;
  description?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      siteName,
      title: `${title} — ${siteName}`,
      url,
      type: "website",
      description,
    },
    twitter: {
      card: "summary",
      title: `${title} — ${siteName}`,
      url,
      description,
    },
    other: {
      "itemprop:name": `${title} — ${siteName}`,
      "itemprop:url": url,
      "itemprop:description": description,
    },
  };

  return metadata;
}
