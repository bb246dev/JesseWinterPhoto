import type { Metadata } from "next";
import { FeatureImage, Hero, PageShell } from "../components";
import { images, reviews } from "../site-data";

export const metadata: Metadata = {
  title: "Cayuga House Reviews",
  description:
    "Guest reviews for Cayuga House, a character-filled downtown Ithaca vacation rental near Cornell, the Commons, Cayuga Lake, and Fall Creek.",
  alternates: { canonical: "/reviews" },
};

export default function Reviews() {
  return (
    <PageShell>
      <Hero
        alt="Welcoming porch and front entry at Cayuga House."
        copy="Guests describe Cayuga House as warm, walkable, cozy, responsive, and well-equipped for family visits, college trips, retreats, and Ithaca weekends."
        eyebrow="Reviews"
        image="/assets/57-jwp-cayugahouse-8143.jpg"
        title="Reviews"
      />
      <section className="reviews-grid" aria-label="Guest reviews">
        {reviews.map(([name, quote]) => (
          <article className="review" key={`${name}-${quote.slice(0, 20)}`}>
            <blockquote>{quote}</blockquote>
            <p aria-label={`Review by ${name}`}>- {name}</p>
          </article>
        ))}
      </section>
      <FeatureImage alt="Cayuga House exterior detail in Ithaca." src={images.welcome} />
    </PageShell>
  );
}
