import * as React from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import Header from "@/components/common/header/Header";
import Footer from "@/components/common/footer/Footer";
import ToasterProvider from "@/components/common/ToasterProvider";
import AttributionTracker from "@/components/common/AttributionTracker";
import { SITE_SETTINGS } from "@/lib/constants/site-config";
import { IMAGES } from "@/lib/constants/images";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { courseApi } from "@/lib/api/course";
import { isEbookProduct } from "@/components/features/home/data/courses.data";
import "./globals.css";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import { cn } from "@/lib/utils";

const beVietnamPro = Be_Vietnam_Pro({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["vietnamese", "latin"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const lora = Lora({
  weight: ["500", "600", "700"],
  subsets: ["vietnamese", "latin"],
  variable: "--font-lora",
  display: "swap",
});

function extractVerificationCode(raw: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  const match = trimmed.match(/content=["']([^"']+)["']/i);
  if (match?.[1]) return match[1];
  return trimmed;
}

async function getCachedSettings() {
  "use cache";
  cacheLife("minutes");
  return siteSettingsApi.getPublicSettings({ cached: true });
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getCachedSettings();
  const siteName = settings.site_name || SITE_SETTINGS.site_name;
  const metaTitle = settings.meta_title || SITE_SETTINGS.meta_title;
  const metaDescription =
    settings.meta_description || SITE_SETTINGS.meta_description;
  const faviconUrl = settings.favicon || IMAGES.FAVICON;
  const verificationCode = extractVerificationCode(
    settings.google_site_verification || SITE_SETTINGS.google_site_verification,
  );

  let metadataBaseUrl = SITE_SETTINGS.site_url;
  try {
    if (settings.primary_domain) {
      new URL(settings.primary_domain);
      metadataBaseUrl = settings.primary_domain;
    }
  } catch {
    metadataBaseUrl = SITE_SETTINGS.site_url;
  }

  const ogImageUrl = settings.og_image || "/images/ebook-cover.jpg";

  return {
    metadataBase: new URL(metadataBaseUrl),
    title: {
      default: metaTitle,
      template: `%s | ${siteName}`,
    },
    description: metaDescription,
    robots: settings.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    verification: verificationCode
      ? { google: verificationCode }
      : undefined,
    icons: {
      icon: [
        { url: faviconUrl, type: "image/png" },
        { url: "/icon.png", type: "image/png" },
      ],
      shortcut: faviconUrl,
      apple: "/apple-icon.png",
    },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName,
      title: metaTitle,
      description: metaDescription,
      images: [{ url: ogImageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
  };
}

async function getCachedPrimaryCheckoutHref(configuredSlug?: string) {
  "use cache";
  cacheLife("minutes");
  const normalizedConfiguredSlug = (configuredSlug || "").trim().toLowerCase();
  try {
    const courses = await courseApi.getAll(undefined, { cached: true });
    const primaryProduct =
      (normalizedConfiguredSlug
        ? courses.find(
            (item) => item.slug.toLowerCase() === normalizedConfiguredSlug,
          )
        : undefined) || courses.find((item) => isEbookProduct(item));
    return primaryProduct ? `/checkout/${primaryProduct.slug}` : undefined;
  } catch {
    return normalizedConfiguredSlug
      ? `/checkout/${normalizedConfiguredSlug}`
      : undefined;
  }
}

async function DynamicHeader() {
  const settings = await getCachedSettings();
  const primaryCheckoutHref = await getCachedPrimaryCheckoutHref(
    settings.landing_content?.checkoutCourseSlug,
  );
  return <Header settings={settings} checkoutHref={primaryCheckoutHref} />;
}

async function DynamicFooterAndScripts() {
  const settings = await getCachedSettings();
  const gaId =
    settings.google_analytics_id || SITE_SETTINGS.google_analytics_tracking_id;
  const gtmId = settings.gtm_id;
  const fbPixelId = settings.facebook_pixel_id;

  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(
    /\/+$/,
    "",
  );
  const siteName = settings.site_name || SITE_SETTINGS.site_name;

  const orgSchema = settings.schema_organization
    ? {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: siteName,
        url: baseUrl,
        logo: `${baseUrl}/logo-tab-1.png`,
        telephone: settings.hotline,
        email: settings.support_email,
        sameAs: [
          settings.fanpage_url,
          settings.youtube_tiktok_url,
        ].filter(Boolean),
      }
    : null;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: baseUrl,
  };

  return (
    <>
      {orgSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Footer settings={settings} />
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {gaId && <GoogleAnalytics gaId={gaId} />}
      {fbPixelId && (
        <>
          <Script id="facebook-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${fbPixelId.replace(/[^a-zA-Z0-9_-]/g, "")}');
              fbq('track', 'PageView');
            `}
          </Script>
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${encodeURIComponent(fbPixelId)}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      )}
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={cn("scroll-smooth", beVietnamPro.variable, lora.variable)}
    >
      <body className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col">
        <AttributionTracker />
        <React.Suspense
          fallback={<div className="h-[72px] w-full border-b border-border bg-white" />}
        >
          <DynamicHeader />
        </React.Suspense>

        {/* Main full-width: mỗi page/section tự bọc <Container> (1440px) cho nội dung */}
        <main className="w-full flex-1">{children}</main>

        <DynamicFooterAndScripts />

        <ToasterProvider />
      </body>
    </html>
  );
}
