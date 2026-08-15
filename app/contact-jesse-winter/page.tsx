import type { Metadata } from "next";
import { ContactPage } from "../components";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({ path: "/contact-jesse-winter", title: "Contact" });

export default ContactPage;
