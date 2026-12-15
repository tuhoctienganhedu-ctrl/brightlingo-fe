import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { SITE_SETTINGS } from "@/lib/constants/site-config";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const [reqHeaders, settings] = await Promise.all([
    headers(),
    siteSettingsApi.getPublicSettings({ cached: true }),
  ]);

  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(
    /\/+$/,
    "",
  );
  const rawHost = (
    reqHeaders.get("x-forwarded-host") ||
    reqHeaders.get("host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");

  const isTempOrPreviewHost =
    rawHost.endsWith(".vercel.app") || rawHost.endsWith(".onrender.com");

  if (settings.noindex || isTempOrPreviewHost) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout/", "/tai-lieu/", "/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
