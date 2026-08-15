import Link from "next/link";
import type { Metadata } from "next";
import { homeMetadata } from "./seo";

export const metadata: Metadata = homeMetadata();

export default function Home() {
  return (
    <main className="cover-page" aria-label="Jesse Winter landing page">
      <section className="cover-card">
        <img
          alt="Jesse Winter"
          className="cover-logo"
          height={597}
          src="/jesse/logo.png"
          width={4038}
        />
        <h1 aria-hidden="true">p</h1>
        <p className="cover-tagline">MOTION STILLS STUDIO</p>
        <Link aria-label="Open portrait portfolio" className="cover-button" href="/portraits-jesse-winter">
          <img alt="" aria-hidden="true" height={140} src="/jesse/enter-glyph.png" width={130} />
        </Link>
      </section>
    </main>
  );
}
