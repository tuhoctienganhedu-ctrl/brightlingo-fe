import * as React from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { courseApi } from "@/lib/api/course";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { SITE_SETTINGS } from "@/lib/constants/site-config";
import { CourseDetailView } from "@/components/features/course-detail";
import { mergeLandingContent } from "@/components/features/home";
import {
  isEbookProduct,
  stripBrandTitleSuffix,
} from "@/components/features/home/data/courses.data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getCachedEbook(slug: string) {
  "use cache";
  cacheLife("minutes");
  return courseApi.getBySlug(slug, { cached: true });
}

async function getCachedPublicSettings() {
  "use cache";
  cacheLife("minutes");
  return siteSettingsApi.getPublicSettings({ cached: true });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [cachedProduct, settings] = await Promise.all([
    getCachedEbook(slug),
    getCachedPublicSettings(),
  ]);

  // Nếu cache trả về null (vd vừa đổi slug ngay trước đó), kiểm tra tươi từ Backend để không bị kẹt 404 ảo
  const product =
    cachedProduct ?? (await courseApi.getBySlug(slug, { cached: false }));

  if (!product) {
    // Không gọi notFound() tại generateMetadata để EbookDetailContent còn chạy kiểm tra redirects_301
    return {
      title: settings.site_name || SITE_SETTINGS.site_name,
    };
  }

  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(
    /\/+$/,
    "",
  );
  const siteName = settings.site_name || SITE_SETTINGS.site_name;
  const rawTitle = product.seoTitle || product.title;
  const seoTitle = stripBrandTitleSuffix(rawTitle, siteName);
  const seoDesc =
    product.seoDescription ||
    product.description ||
    `${product.tagBadge}. ${product.benefits?.[0]?.description || ""}`;
  const rawImg = product.ogImage || product.image;
  const ogImg = typeof rawImg === "string" ? rawImg : rawImg?.src;
  const canonicalPath = isEbookProduct(product)
    ? `/ebook/${product.slug}`
    : `/khoa-hoc/${product.slug}`;

  return {
    title: seoTitle,
    description: seoDesc,
    alternates: {
      canonical: `${baseUrl}${canonicalPath}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      images: ogImg ? [{ url: ogImg }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDesc,
      images: ogImg ? [ogImg] : undefined,
    },
  };
}

async function EbookDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const [cachedProduct, settings] = await Promise.all([
    getCachedEbook(slug),
    getCachedPublicSettings(),
  ]);
  const product =
    cachedProduct ?? (await courseApi.getBySlug(slug, { cached: false }));

  // Ưu tiên sản phẩm thật trong DB: chỉ kiểm tra redirects_301 khi slug không tồn tại, tránh vòng lặp vô hạn khi đổi slug qua lại
  if (!product) {
    const matchedRedirect = (settings.redirects_301 || []).find(
      (r) =>
        r.from === `/ebook/${slug}` ||
        r.from === `/khoa-hoc/${slug}` ||
        r.from === `ebook/${slug}` ||
        r.from === `/${slug}`,
    );
    const targetPath = matchedRedirect?.to?.trim().replace(/\/+$/, "");
    if (targetPath && targetPath !== `/ebook/${slug}`) {
      redirect(targetPath);
    }
    notFound();
  }

  // Nếu sản phẩm không phải EBOOK mà là COURSE -> chuyển hướng chuẩn sang /khoa-hoc/[slug]
  if (!isEbookProduct(product)) {
    redirect(`/khoa-hoc/${product.slug}`);
  }

  const redirectToSlug = product.redirectToSlug;
  if (redirectToSlug && redirectToSlug !== slug) {
    redirect(`/ebook/${redirectToSlug}`);
  }
  if (product.slug && product.slug !== slug) {
    redirect(`/ebook/${product.slug}`);
  }

  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(
    /\/+$/,
    "",
  );
  const productUrl = `${baseUrl}/ebook/${product.slug}`;
  const rawSchemaImg = product.ogImage || product.image;
  const schemaImg =
    typeof rawSchemaImg === "string"
      ? rawSchemaImg
      : rawSchemaImg?.src
        ? `${baseUrl}${rawSchemaImg.src}`
        : undefined;

  const ebookJsonLd = settings.schema_course
    ? {
        "@context": "https://schema.org",
        "@type": "Book",
        bookFormat: "https://schema.org/EBook",
        name: product.title,
        url: productUrl,
        ...(schemaImg ? { image: schemaImg } : {}),
        description:
          product.seoDescription || product.description || product.tagBadge,
        publisher: {
          "@type": "Organization",
          name: settings.site_name || SITE_SETTINGS.site_name,
          sameAs: baseUrl,
        },
        offers: {
          "@type": "Offer",
          url: productUrl,
          price: product.price,
          priceCurrency: "VND",
          availability: "https://schema.org/InStock",
        },
      }
    : null;

  const faqItems = Array.isArray(product.faqs) ? product.faqs : [];
  const faqJsonLd =
    settings.schema_faq && faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const breadcrumbJsonLd = settings.schema_breadcrumb
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: `${baseUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Ebook & Khóa học",
            item: `${baseUrl}/ebook-khoa-hoc`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: `${baseUrl}/ebook/${product.slug}`,
          },
        ],
      }
    : null;

  const landingContent = mergeLandingContent(settings.landing_content);
  const configuredSlug = (landingContent.checkoutCourseSlug || "")
    .trim()
    .toLowerCase();
  const normalizedProductSlug = (product.slug || "").trim().toLowerCase();
  const isPrimaryLandingEbook = configuredSlug
    ? normalizedProductSlug === configuredSlug
    : normalizedProductSlug === "toi-tu-hoc-tieng-anh";

  const siteFaqs = (settings.faqs_list || []).filter(
    (faq) => faq.question?.trim() && faq.answer?.trim(),
  );

  return (
    <>
      {ebookJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ebookJsonLd) }}
        />
      )}
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <CourseDetailView
        course={product}
        bottomBanner={settings.active_banners?.course_detail_bottom}
        landingContent={isPrimaryLandingEbook ? landingContent : undefined}
        siteFaqs={isPrimaryLandingEbook ? siteFaqs : undefined}
        hotline={settings.hotline}
      />
    </>
  );
}

export default function EbookDetailPage(props: PageProps) {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-[80vh] w-full items-center justify-center bg-[#F8FAFC]">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <EbookDetailContent {...props} />
    </React.Suspense>
  );
}
