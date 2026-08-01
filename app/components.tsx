import Link from "next/link";
import { images, navItems, Photo, site } from "./site-data";

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-inner">
        <Link aria-label="Cayuga House home" className="brand" href="/">
          <img alt="Cayuga House" src={images.logo} />
        </Link>
        <nav aria-label="Primary navigation" className="primary-nav">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer navigation" className="footer-nav">
        <Link href="/">Cayuga House</Link>
        <Link href="/attractions">Information and Attractions</Link>
        <Link href="/townhouse-704">Booking Cayuga House</Link>
        <Link href="/contact-us">Contact Cayuga House</Link>
      </nav>
      <address>
        <strong>{site.name}</strong>
        <span>{site.address.street},</span>
        <span>
          {site.address.locality}, {site.address.region}, {site.address.postalCode},
        </span>
        <span>{site.address.country}</span>
        <a href={`tel:${site.phone.replace(/[^0-9]/g, "")}`}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </address>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

export function Hero({
  title,
  copy,
  image,
  alt,
  eyebrow,
}: {
  title: string;
  copy?: string;
  image: string;
  alt: string;
  eyebrow?: string;
}) {
  return (
    <section className="hero">
      <img alt={alt} className="hero-image" src={image} />
      <div className="hero-content">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {copy ? <p>{copy}</p> : null}
      </div>
    </section>
  );
}

export function TextBlock({
  kicker,
  title,
  children,
  className = "",
}: {
  kicker?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`text-block ${className}`}>
      <div>
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        <h2>{title}</h2>
      </div>
      <div className="text-flow">{children}</div>
    </section>
  );
}

export function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <section aria-label="Photo gallery" className="gallery">
      {photos.map(([src, alt]) => (
        <figure key={src}>
          <img alt={alt} loading="lazy" src={src} />
        </figure>
      ))}
    </section>
  );
}

export function FeatureImage({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="feature-image">
      <img alt={alt} loading="lazy" src={src} />
    </figure>
  );
}

export function MapEmbed() {
  return (
    <div className="map-frame">
      <iframe
        allowFullScreen
        className="map-embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=42.4474718,-76.4996099&z=12&t=m&output=embed"
        title="Interactive map with a pin for Cayuga House in central Ithaca, New York"
      />
    </div>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      type="application/ld+json"
    />
  );
}
