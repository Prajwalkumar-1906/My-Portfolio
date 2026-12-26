import { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/who", "/recruiter", "/browse", "/sessions", "/network", "/contact", "/privacy"];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8
  }));
}
