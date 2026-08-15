import type { Metadata } from "next";
import { GalleryPage } from "../components";
import { galleries } from "../jesse-data";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  path: "/print-jesse-winter",
  title: "Print",
  description: "Advertising and Marketing Print Campaigns and Editorial Work",
});

export default function PrintPage() {
  return <GalleryPage activeKey="print" portraits={galleries.print} title="PRINT" />;
}
