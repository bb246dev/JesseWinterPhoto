import Link from "next/link";
import { JsonLd, MapEmbed, PageShell } from "./components";
import { gallery704, gallery706, images, site } from "./site-data";

function HomeSummaryRow({
  title,
  photos,
}: {
  title: string;
  photos: readonly (readonly [string, string])[];
}) {
  return (
    <section className="home-summary-block" aria-label={`${title} photos`}>
      <div className="home-summary-header">
        <h2>{title}</h2>
        <div aria-hidden="true" className="summary-arrows">
          <span>‹</span>
          <span>›</span>
        </div>
      </div>
      <div className="home-summary-gallery">
        {photos.map(([src, alt]) => (
          <figure key={src}>
            <img alt={alt} loading="lazy" src={src} />
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: site.name,
          description: site.description,
          url: site.url,
          telephone: site.phone,
          email: site.email,
          image: `${site.url}${images.hero}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.locality,
            addressRegion: site.address.region,
            postalCode: site.address.postalCode,
            addressCountry: "US",
          },
        }}
      />
      <section aria-label="Cayuga House exterior" className="home-cover">
        <img alt="Illustration of Cayuga House in downtown Ithaca." src={images.hero} />
      </section>
      <section className="home-copy-section">
        <h1>Ithaca Vacation Home Downtown Getaway</h1>
        <div className="home-copy">
          <p>
            Cayuga House is an idyllic three bedroom townhouse located minutes
            away from Ithaca’s bustling downtown district. Although centrally
            located, Cayuga House is a quiet reprieve from the city, perfect for
            a weekend getaway or extended stay.
          </p>
          <Link className="button-link" href="/townhouse-704">
            Learn more
          </Link>
        </div>
      </section>
      <section className="home-copy-section home-copy-section--compact">
        <h2>Attractions</h2>
        <div className="home-copy">
          <p>
            As well as being convenient to the specialty shops, dining,
            galleries, theaters and historic architecture of Downtown, the house
            is within easy reach of the many access points and fun activities to
            do on and around Cayuga Lake, the longest of central New York's
            glacial Finger Lakes.
          </p>
          <Link className="button-link" href="/attractions">
            Learn more
          </Link>
        </div>
      </section>
      <HomeSummaryRow title="Townhouse 706" photos={gallery704.slice(0, 3)} />
      <HomeSummaryRow title="Towmhouse 704" photos={gallery706.slice(0, 3)} />
      <section className="home-banner">
        <img alt="Outdoor meal on the Cayuga House deck." loading="lazy" src="/assets/22-jwp-cayugahouse-8059.jpg" />
        <h2>We can't wait to see you.</h2>
      </section>
      <section className="contact-map-section">
        <div className="contact-copy">
          <h2>Contact Us</h2>
          <p>
            Conor Gaffney (Management)
            <br />
            C. <a href={`tel:${site.managementPhone.replace(/[^0-9]/g, "")}`}>{site.managementPhone}</a>
          </p>
          <p>
            Owner:{" "}
            <a href="https://www.jessewinter.com" rel="noreferrer" target="_blank">
              www.jessewinter.com
            </a>
          </p>
          <p>
            Instagram{" "}
            <a href="https://www.instagram.com/cayugahouse" rel="noreferrer" target="_blank">
              @cayugahouse
            </a>
          </p>
          <h2>Find Us</h2>
          <p>
            704 N. Cayuga St
            <br />
            Ithaca, N.Y. 14850
          </p>
        </div>
        <MapEmbed />
      </section>
      <figure className="contact-illustration">
        <img alt="Illustrated Cayuga House neighborhood map." loading="lazy" src={images.map} />
      </figure>
    </PageShell>
  );
}
