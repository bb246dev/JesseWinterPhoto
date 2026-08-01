import type { Metadata } from "next";
import { FeatureImage, Gallery, Hero, PageShell, TextBlock } from "../components";
import { amenities704, gallery704, images, propertyAmenities } from "../site-data";

export const metadata: Metadata = {
  title: "Townhouse 704 | Ithaca Vacation Rental",
  description:
    "Explore Townhouse 704, the Modern Vintage side of Cayuga House in downtown Ithaca, with three bedrooms, a sunroom, backyard access, and walkable Fall Creek location.",
  alternates: { canonical: "/townhouse-704" },
};

export default function Townhouse704() {
  return (
    <PageShell>
      <Hero
        alt="Porch at Townhouse 704 in Fall Creek, Ithaca."
        copy="Unit 704, The Modern Vintage, offers a downstairs half bathroom, private access to the natural backyard with grill, and a convertible sunroom for additional guests."
        eyebrow="Townhouse 704"
        image={images.porch}
        title="The Modern Vintage"
      />
      <TextBlock title="About Cayuga House 704">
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
      <FeatureImage
        alt="Living room update at Townhouse 704 with warm seating and artwork."
        src={images.livingRoom}
      />
      <section className="section-heading">
        <p className="eyebrow">Gallery</p>
        <h2>Townhouse 704</h2>
      </section>
      <Gallery photos={gallery704} />
      <TextBlock kicker="Amenities" title="Comforts for a longer stay">
        <ul className="check-list">
          {amenities704.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </TextBlock>
      <TextBlock kicker="The Property" title="Private outdoor space">
        <p>
          Guests have full access to the private fenced-in backyard that boasts
          a spacious wood deck, perfect for outdoor grilling and barbecues. A
          serene porch allows for leisure dining or a morning coffee break.
        </p>
        <ul className="check-list">
          {propertyAmenities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          To view check-in, checkout, cancellation, and other policies, contact
          Cayuga House management.
        </p>
      </TextBlock>
      <FeatureImage alt="Cafe near Cayuga House in Ithaca." src={images.cafe} />
    </PageShell>
  );
}
