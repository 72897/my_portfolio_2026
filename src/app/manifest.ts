import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { defaultDescription, siteName } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteConfig.name,
    description: defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f5",
    theme_color: "#181818",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
