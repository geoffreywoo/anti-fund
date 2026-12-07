import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://antifund.com";
  const routes = [
    "",
    "/manifesto",
    "/agent",
    "/job",
    "/job/associate",
    "/job/capital",
    "/legal",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/manifesto" || route === "/agent" ? 0.8 : 0.5,
  }));
}
