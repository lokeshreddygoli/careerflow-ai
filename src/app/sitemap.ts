import type { MetadataRoute } from "next";
import { jobs } from "@/data/jobs";
import { companies } from "@/data/companies";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/jobs",
    "/companies",
    "/post-job",
    "/saved",
    "/ai-match",
    "/about",
    "/compare",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const jobRoutes = jobs.map((job) => ({
    url: `${SITE_URL}/jobs/${job.id}`,
    lastModified: new Date(job.postedAt),
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  const companyRoutes = companies.map((c) => ({
    url: `${SITE_URL}/companies/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...jobRoutes, ...companyRoutes];
}
