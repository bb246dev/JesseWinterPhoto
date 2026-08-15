import type { Metadata } from "next";
import { PortraitGallery } from "../components";
import { portraits } from "../jesse-data";

export const metadata: Metadata = {
  title: "Portrait ",
  alternates: {
    canonical: "/portraits-jesse-winter",
  },
};

export default function PortraitPage() {
  return (
    <main className="portfolio-page">
      <aside className="portfolio-sidebar" aria-label="Portfolio navigation">
        <a href="/" aria-label="Jesse Winter home">
          <img alt="Jesse Winter" className="sidebar-logo" height={597} src="/jesse/logo.png" width={4038} />
        </a>
        <nav>
          <a className="active" href="/portraits-jesse-winter">
            PORTRAIT
          </a>
          <a href="/portraits-jesse-winter">VIDEO</a>
          <a href="/portraits-jesse-winter">PRINT</a>
          <a href="/portraits-jesse-winter">THE GREATS</a>
          <a href="/portraits-jesse-winter">SHELTERING</a>
          <span />
          <a href="/portraits-jesse-winter">ABOUT</a>
          <a href="/portraits-jesse-winter">TEN10 STUDIOS</a>
          <a href="/portraits-jesse-winter">CONTACT</a>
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
      <section className="portfolio-wrap">
        <h1 className="portfolio-title">PORTRAIT</h1>
        <PortraitGallery portraits={portraits} />
      </section>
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
    </main>
  );
}
