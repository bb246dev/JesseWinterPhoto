import type { Metadata } from "next";
import { Gallery, Hero, PageShell, TextBlock } from "../components";
import { gallery706 } from "../site-data";

export const metadata: Metadata = {
  title: "Townhouse 706 | The Bohemian",
  description:
    "Explore Townhouse 706, the Bohemian side of Cayuga House in downtown Ithaca, with three bedrooms, an office/flex bedroom, smart TV, and vintage character.",
  alternates: { canonical: "/townhouse-706" },
};

export default function Townhouse706() {
  return (
    <PageShell>
      <Hero
        alt="Townhouse 706 living area with vintage furnishings and warm decor."
        copy="Unit 706, The Bohemian, includes an office/flex bedroom as well as a smart TV in the master suite."
        eyebrow="Townhouse 706"
        image="/assets/28-cayugahouse-706-finals-051525-5077.jpg"
        title="The Bohemian"
      />
      <TextBlock title="About Cayuga House 706">
        <p>
          Cayuga House is an idyllic duplex property in Fall Creek, Ithaca. Each
          three bedroom townhouse is located minutes away from the historic
          downtown district. The two private townhouses are fully stocked with
          all of the amenities needed for a meaningful vacation, retreat or
          sabbatical.
        </p>
        <p>
          Cayugahouse aspires to merge convenience and character into a
          contemporary refuge for travelers seeking the magic of Ithaca.
        </p>
      </TextBlock>
      <section className="section-heading">
        <p className="eyebrow">Gallery</p>
        <h2>Townhouse 706</h2>
      </section>
      <Gallery photos={gallery706} />
    </PageShell>
  );
}
