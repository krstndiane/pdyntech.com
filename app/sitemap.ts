import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const paths = ["/", "/projects", "/recognition", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
