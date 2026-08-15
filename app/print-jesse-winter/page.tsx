import type { Metadata } from "next";
import { GalleryPage } from "../components";
import { galleries } from "../jesse-data";

export const metadata: Metadata = {
  title: "Print",
  alternates: { canonical: "/print-jesse-winter" },
};

export default function PrintPage() {
  return <GalleryPage activeKey="print" portraits={galleries.print} title="PRINT" />;
}
