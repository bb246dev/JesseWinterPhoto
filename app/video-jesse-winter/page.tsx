import type { Metadata } from "next";
import { VideoPage } from "../components";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  path: "/video-jesse-winter",
  title: "Video",
  description: "Video Production and Video Documentaries",
});

export default VideoPage;
