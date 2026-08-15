import type { Metadata } from "next";
import "./globals.css";

const description =
  "Jesse Winter is a New York City-based photographer working largely in portrait photography. His work extends across genres, including editorial, documentary, commercial, and environmental.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jessewinter.com"),
  title: {
    default: "Jesse Winter",
    template: "%s — Jesse Winter",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jesse Winter",
    description,
    url: "https://jessewinter.com",
    siteName: "Jesse Winter",
    images: [
      {
        url: "/jesse/logo.png",
        width: 1500,
        height: 222,
        alt: "Jesse Winter",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jesse Winter",
    description,
    images: ["/jesse/logo.png"],
  },
  icons: {
    icon: "/jesse/favicon.ico",
    shortcut: "/jesse/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}
