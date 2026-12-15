import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { courseApi } from "@/lib/api/course";
import { SITE_SETTINGS } from "@/lib/constants/site-config";
import { getProductDetailHref } from "@/components/features/home/data/courses.data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [settings, courses] = await Promise.all([
    siteSettingsApi.getPublicSettings({ cached: true }),
    courseApi.getAll(undefined, { cached: true }),
  ]);

  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(
    /\/+$/,
    "",
  );
  const nowIso = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: nowIso,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/ebook-khoa-hoc`,
      lastModified: nowIso,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/chinh-sach-thanh-toan`,
      lastModified: nowIso,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/chinh-sach-hoan-tien`,
      lastModified: nowIso,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/giao-tai-lieu-so`,
      lastModified: nowIso,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/chinh-sach-bao-mat`,
      lastModified: nowIso,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/dieu-khoan-su-dung`,
      lastModified: nowIso,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const courseRoutes: MetadataRoute.Sitemap = (courses || [])
    .filter((course) => !course.status || course.status.toUpperCase() === "PUBLISHED")
    .map((course) => ({
      url: `${baseUrl}${getProductDetailHref(course)}`,
      lastModified: nowIso,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  return [...staticRoutes, ...courseRoutes];
}
