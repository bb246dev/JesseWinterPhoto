import type { Metadata } from "next";
import { JsonLd, MapEmbed, PageShell } from "../components";
import { images, site } from "../site-data";

export const metadata: Metadata = {
  title: "Contact Cayuga House",
  description:
    "Contact Cayuga House management and find the downtown Ithaca vacation rental at 704 N. Cayuga Street, Ithaca, NY 14850.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUs() {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Cayuga House",
          url: `${site.url}/contact-us`,
          mainEntity: {
            "@type": "LodgingBusiness",
            name: site.name,
            telephone: site.phone,
            email: site.email,
          },
        }}
      />
      <section className="contact-map-section contact-map-section--page">
        <div className="contact-copy">
          <h1>Contact Us</h1>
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
