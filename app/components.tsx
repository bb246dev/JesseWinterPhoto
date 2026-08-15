"use client";

import { useEffect, useState } from "react";
import { about, contact, galleries, navItems, ten10, videos } from "./jesse-data";
import type { Portrait } from "./jesse-data";

export function PortfolioShell({
  activeKey,
  children,
}: {
  activeKey: string;
  children: React.ReactNode;
}) {
  return (
    <main className="portfolio-page">
      <aside className="portfolio-sidebar" aria-label="Portfolio navigation">
        <a href="/" aria-label="Jesse Winter home">
          <img alt="Jesse Winter" className="sidebar-logo" height={597} src="/jesse/logo.png" width={4038} />
        </a>
        <nav>
          {navItems.slice(0, 5).map((item) => (
            <a className={activeKey === item.key ? "active" : ""} href={item.href} key={item.key}>
              {item.label}
            </a>
          ))}
          <span />
          {navItems.slice(5).map((item) => (
            <a className={activeKey === item.key ? "active" : ""} href={item.href} key={item.key}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="social-links" aria-label="Social links">
          <a href="https://instagram.com/jessewinter" rel="noreferrer" target="_blank" aria-label="Instagram">
            ◎
          </a>
          <a href="http://theofficialdisconnectedblog.tumblr.com" rel="noreferrer" target="_blank" aria-label="Tumblr">
            t
          </a>
        </div>
      </aside>
      {children}
    </main>
  );
}

export function GalleryPage({
  activeKey,
  title,
  intro,
  portraits,
}: {
  activeKey: string;
  title: string;
  intro?: string;
  portraits: Portrait[];
}) {
  return (
    <PortfolioShell activeKey={activeKey}>
      <section className="portfolio-wrap">
        <h1 className="portfolio-title">{title}</h1>
        {intro ? <p className="gallery-intro">{intro}</p> : null}
        <PortraitGallery portraits={portraits} />
      </section>
      <ContactFooter />
    </PortfolioShell>
  );
}

export function PortraitGallery({ portraits }: { portraits: Portrait[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePortrait = activeIndex === null ? null : portraits[activeIndex];
  const columns = distributePortraits(portraits);

  useEffect(() => {
    const match = window.location.hash.match(/^#image-(\d+)$/);
    if (!match) return;
    const index = Number(match[1]) - 1;
    if (index >= 0 && index < portraits.length) setActiveIndex(index);
  }, [portraits.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index === null ? index : (index + portraits.length - 1) % portraits.length));
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index === null ? index : (index + 1) % portraits.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.classList.add("has-lightbox");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("has-lightbox");
    };
  }, [activeIndex, portraits.length]);

  return (
    <>
      <div className="portrait-grid">
        {columns.map((column, columnIndex) => (
          <div className="portrait-column" key={columnIndex}>
            {column.map(({ portrait, index }) => (
              <button
                aria-label={`Open ${portrait.alt}`}
                className="portrait-link"
                key={portrait.src}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <img
                  alt={portrait.alt}
                  height={portrait.height}
                  loading="lazy"
                  src={portrait.src}
                  width={portrait.width}
                />
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="portrait-mobile-list">
        {portraits.map((portrait, index) => (
          <button
            aria-label={`Open ${portrait.alt}`}
            className="portrait-link"
            key={portrait.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <img alt={portrait.alt} height={portrait.height} loading="lazy" src={portrait.src} width={portrait.width} />
          </button>
        ))}
      </div>
      {activePortrait ? (
        <div className="lightbox" onClick={() => setActiveIndex(null)} role="dialog" aria-modal="true">
          <button className="lightbox-close" type="button" aria-label="Close">
            ×
          </button>
          <button
            className="lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + portraits.length - 1) % portraits.length);
            }}
            type="button"
            aria-label="Previous"
          >
            ‹
          </button>
          <img
            alt={activePortrait.alt}
            height={activePortrait.height}
            onClick={(event) => event.stopPropagation()}
            src={activePortrait.src}
            width={activePortrait.width}
          />
          <button
            className="lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % portraits.length);
            }}
            type="button"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      ) : null}
    </>
  );
}

export function VideoPage() {
  return (
    <PortfolioShell activeKey="video">
      <section className="portfolio-wrap content-wrap">
        <h1 className="portfolio-title">VIDEO</h1>
        <div className="video-list">
          {videos.map((video, index) => (
            <figure className="video-item" key={`${video.src ?? video.thumbnail}-${index}`}>
              {"src" in video ? (
                <iframe
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  src={video.src}
                  title={video.caption || `Jesse Winter video ${index + 1}`}
                />
              ) : (
                <img alt={video.caption || "Jesse Winter video thumbnail"} src={video.thumbnail} />
              )}
              {video.caption ? <figcaption>{video.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </section>
      <ContactFooter />
    </PortfolioShell>
  );
}

export function AboutPage() {
  return (
    <PortfolioShell activeKey="about">
      <section className="portfolio-wrap content-wrap about-layout">
        {about.image ? (
          <img
            alt={about.image.alt || "Jesse Winter portrait"}
            className="about-image"
            height={about.image.height}
            src={about.image.src}
            width={about.image.width}
          />
        ) : null}
        <div className="text-content">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h1>CLIENTS</h1>
          <div className="client-list">
            {about.clients.map((client) => (
              <p key={client}>{client}</p>
            ))}
          </div>
        </div>
      </section>
      <ContactFooter />
    </PortfolioShell>
  );
}

export function Ten10Page() {
  return (
    <PortfolioShell activeKey="ten10">
      <section className="portfolio-wrap content-wrap">
        <h1 className="portfolio-title">TEN10 STUDIOS</h1>
        <div className="text-content ten10-copy">
          {ten10.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <PortraitGallery portraits={galleries.ten10} />
      </section>
      <ContactFooter />
    </PortfolioShell>
  );
}

export function ContactPage() {
  return (
    <PortfolioShell activeKey="contact">
      <section className="portfolio-wrap content-wrap contact-layout">
        {contact.blocks.map((block) => (
          <p key={block}>
            {block.split("\n").map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
        ))}
      </section>
    </PortfolioShell>
  );
}

export function ContactFooter() {
  return (
    <footer className="portrait-footer">
      <ul>
        <li>
          <h2>Get in touch</h2>
        </li>
        <li>917.449.9539</li>
        <li>
          <a href="mailto:jesse@jessewinter.com" target="_blank">
            jesse@jessewinter.com
          </a>
        </li>
      </ul>
    </footer>
  );
}

function distributePortraits(portraits: Portrait[]) {
  const columns: { portrait: Portrait; index: number }[][] = [[], [], []];
  const heights = [0, 0, 0];

  portraits.forEach((portrait, index) => {
    const columnIndex = heights.indexOf(Math.min(...heights));
    columns[columnIndex].push({ portrait, index });
    heights[columnIndex] += portrait.height / portrait.width;
  });

  return columns;
}
