import type { Metadata } from "next";
import { AboutPage } from "../components";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({ path: "/about-jesse-winter", title: "About" });

export default AboutPage;
