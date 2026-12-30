import type { MetadataRoute } from "next";

const pages = [
  "",
  "/services",
  "/services/switchboard-upgrades",
  "/projects",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `https://www.wildelectrical.au${page}`,
  }));
}
