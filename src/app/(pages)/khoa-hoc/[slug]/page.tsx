import * as React from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { courseApi } from "@/lib/api/course";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { SITE_SETTINGS } from "@/lib/constants/site-config";
import { CourseDetailView } from "@/components/features/course-detail";
import {
  isEbookProduct,
  stripBrandTitleSuffix,
} from "@/components/features/home/data/courses.data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    { slug: "english-for-real-life" },
    { slug: "phan-xa-giao-tiep-30-ngay" },
    { slug: "phat-am-chuan-my-shadowing" },
    { slug: "dam-thoai-du-lich-san-bay" },
    { slug: "tieng-anh-nha-hang-cafe-smalltalk" },
    { slug: "business-english-for-global-work" },
    { slug: "viet-email-thuong-mai-chuyen-nghiep" },
    { slug: "thuyet-trinh-dam-phan-tieng-anh" },
    { slug: "phong-van-xin-viec-tap-doan-da-quoc-gia" },
    { slug: "tieng-anh-hop-meeting-va-brainstorming" },
    { slug: "ielts-writing-master-kit" },
    { slug: "ielts-speaking-band-8-formula" },
    { slug: "toeic-900-cap-toc-nghe-doc" },
    { slug: "ielts-reading-skimming-scanning" },
    { slug: "bo-de-du-doan-ielts-quy-moi-nhat" },
    { slug: "ngu-phap-1000-mau-cau-so" },
    { slug: "lay-goc-tieng-anh-tu-so-0" },
    { slug: "hack-3000-tu-vung-theo-chu-de" },
    { slug: "he-thong-12-thi-ung-dung-thuc-te" },
    { slug: "cau-truc-cau-va-phan-xa-dat-cau-nhanh" },
  ];
}

async function getCachedCourse(slug: string) {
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
  const [cachedCourse, settings] = await Promise.all([
    getCachedCourse(slug),
    getCachedPublicSettings(),
  ]);

  // Nếu cache trả về null (vd vừa đổi slug ngay trước đó), kiểm tra tươi từ Backend để không bị kẹt 404 ảo
  const course =
    cachedCourse ?? (await courseApi.getBySlug(slug, { cached: false }));

  if (!course) {
    // Không gọi notFound() tại generateMetadata để CourseDetailContent còn chạy kiểm tra redirects_301
    return {
      title: settings.site_name || SITE_SETTINGS.site_name,
    };
  }
  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(/\/+$/, "");
  const siteName = settings.site_name || SITE_SETTINGS.site_name;

  const seoTitle = stripBrandTitleSuffix(course.seoTitle || course.title, siteName);
  const seoDesc =
    course.seoDescription ||
    course.description ||
    `${course.tagBadge}. ${course.benefits?.[0]?.description || ""}`;
  const rawImg = course.ogImage || course.image;
  const ogImg = typeof rawImg === "string" ? rawImg : rawImg?.src;

  return {
    title: seoTitle,
    description: seoDesc,
    alternates: {
      canonical: `${baseUrl}/khoa-hoc/${course.slug}`,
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

async function CourseDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const [cachedCourse, settings] = await Promise.all([
    getCachedCourse(slug),
    getCachedPublicSettings(),
  ]);
  const course =
    cachedCourse ?? (await courseApi.getBySlug(slug, { cached: false }));

  // Ưu tiên khóa học thật trong DB: chỉ kiểm tra redirects_301 khi slug không tồn tại, tránh vòng lặp vô hạn khi đổi slug qua lại
  if (!course) {
    const matchedRedirect = (settings.redirects_301 || []).find(
      (r) =>
        r.from === `/khoa-hoc/${slug}` ||
        r.from === `/ebook/${slug}` ||
        r.from === `khoa-hoc/${slug}` ||
        r.from === `/${slug}`,
    );
    const targetPath = matchedRedirect?.to?.trim().replace(/\/+$/, "");
    if (targetPath && targetPath !== `/khoa-hoc/${slug}`) {
      redirect(targetPath);
    }
    notFound();
  }

  // Nếu sản phẩm là EBOOK -> tự động chuyển hướng chuẩn sang /ebook/[slug]
  if (isEbookProduct(course)) {
    redirect(`/ebook/${course.slug}`);
  }

  const redirectToSlug = course.redirectToSlug;
  if (redirectToSlug && redirectToSlug !== slug) {
    redirect(`/khoa-hoc/${redirectToSlug}`);
  }
  if (course.slug && course.slug !== slug) {
    redirect(`/khoa-hoc/${course.slug}`);
  }

  const baseUrl = (settings.primary_domain || SITE_SETTINGS.site_url).replace(/\/+$/, "");
  const courseUrl = `${baseUrl}/khoa-hoc/${course.slug}`;
  const rawSchemaImg = course.ogImage || course.image;
  const schemaImg =
    typeof rawSchemaImg === "string"
      ? rawSchemaImg
      : rawSchemaImg?.src
        ? `${baseUrl}${rawSchemaImg.src}`
        : undefined;

  const courseJsonLd = settings.schema_course
    ? {
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.title,
        url: courseUrl,
        ...(schemaImg ? { image: schemaImg } : {}),
        description:
          course.seoDescription || course.description || course.tagBadge,
        provider: {
          "@type": "Organization",
          name: settings.site_name || SITE_SETTINGS.site_name,
          sameAs: baseUrl,
        },
        offers: {
          "@type": "Offer",
          url: courseUrl,
          price: course.price,
          priceCurrency: "VND",
          availability: "https://schema.org/InStock",
        },
      }
    : null;

  const faqItems = Array.isArray(course.faqs) ? course.faqs : [];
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
            name: course.title,
            item: `${baseUrl}/khoa-hoc/${course.slug}`,
          },
        ],
      }
    : null;

  return (
    <>
      {courseJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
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
        course={course}
        bottomBanner={settings.active_banners?.course_detail_bottom}
      />
    </>
  );
}

export default function CourseDetailPage(props: PageProps) {
  return (
    <React.Suspense
      fallback={
        <div className="w-full min-h-[80vh] bg-[#F8FAFC] flex items-center justify-center">
          <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      }
    >
      <CourseDetailContent {...props} />
    </React.Suspense>
  );
}
