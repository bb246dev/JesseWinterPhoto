import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jessewinter.com"),
  title: {
    default: "Jesse Winter",
    template: "%s — Jesse Winter",
  },
  icons: {
    icon: "/jesse/favicon.ico",
    shortcut: "/jesse/favicon.ico",
    apple: "/jesse/favicon.ico",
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
