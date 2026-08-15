import type { Metadata } from "next";
import { GalleryPage } from "../components";
import { galleries } from "../jesse-data";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  path: "/the-greats-jesse-winter",
  title: "The Greats",
  description: "Notable and Famous Portrait Subjects",
});

export default function GreatsPage() {
  return (
    <GalleryPage
      activeKey="greats"
      intro="Through the years some of my favorite notable and famous subjects"
      portraits={galleries.greats}
      showCaptions
      title="The Greats"
    />
  );
}
