import type { Metadata } from "next";
import { Ten10Page } from "../components";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  path: "/ten10studios",
  title: "Ten10 Studios",
  description:
    "A creative community space for making visuals, inspiring ideas, and connecting artists. Ten10 Studios is always interested in seeing new work, supporting local artists and the community.",
});

export default Ten10Page;
