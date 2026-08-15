import type { Metadata } from "next";
import { GalleryPage } from "../components";
import { galleries } from "../jesse-data";

export const metadata: Metadata = {
  title: "The Greats",
  alternates: { canonical: "/the-greats-jesse-winter" },
};

export default function GreatsPage() {
  return (
    <GalleryPage
      activeKey="greats"
      intro="Through the years some of my favorite notable and famous subjects"
      portraits={galleries.greats}
      title="The Greats"
    />
  );
}
