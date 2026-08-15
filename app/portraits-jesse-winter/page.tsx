import type { Metadata } from "next";
import { GalleryPage } from "../components";
import { galleries } from "../jesse-data";

export const metadata: Metadata = {
  title: "Portrait ",
  alternates: {
    canonical: "/portraits-jesse-winter",
  },
};

export default function PortraitPage() {
  return <GalleryPage activeKey="portrait" portraits={galleries.portrait} title="PORTRAIT" />;
}
