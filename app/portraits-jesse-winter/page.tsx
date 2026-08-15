import type { Metadata } from "next";
import { GalleryPage } from "../components";
import { galleries } from "../jesse-data";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({ path: "/portraits-jesse-winter", title: "Portrait " });

export default function PortraitPage() {
  return <GalleryPage activeKey="portrait" portraits={galleries.portrait} title="PORTRAIT" />;
}
