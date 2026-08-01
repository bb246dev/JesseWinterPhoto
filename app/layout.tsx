import type { Metadata } from "next";
import "./globals.css";
import { site } from "./site-data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Cayuga House | Downtown Ithaca Vacation Rental",
    template: "%s | Cayuga House",
  },
  description: site.description,
  keywords: [
    "Cayuga House",
    "Ithaca vacation rental",
    "downtown Ithaca rental",
    "Fall Creek Ithaca",
    "Cayuga Lake lodging",
    "Cornell vacation rental",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Cayuga House | Downtown Ithaca Vacation Rental",
    description: site.description,
    url: site.url,
    siteName: "Cayuga House",
    images: [
      {
        url: "/assets/04-cayuga-house.jpg",
        width: 1500,
        height: 1200,
        alt: "Exterior of Cayuga House in downtown Ithaca.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cayuga House | Downtown Ithaca Vacation Rental",
    description: site.description,
    images: ["/assets/04-cayuga-house.jpg"],
  },
  icons: {
    icon: "/assets/01-favicon.ico",
    shortcut: "/assets/01-favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
