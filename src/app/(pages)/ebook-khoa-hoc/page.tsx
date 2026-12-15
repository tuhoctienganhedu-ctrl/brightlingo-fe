import * as React from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Container,
} from "@/components/common";
import { CoursesSection } from "@/components/features/home/sections/CoursesSection";
import { mergeLandingContent } from "@/components/features/home";
import { courseApi } from "@/lib/api/course";
import { siteSettingsApi } from "@/lib/api/site-settings";

export const metadata: Metadata = {
  title: "Ebook & Khóa học tiếng Anh thực chiến",
  description:
    "Tổng hợp Ebook tài liệu số và các khóa học tiếng Anh thực chiến trọn đời tại EngNest.",
  alternates: {
    canonical: "/ebook-khoa-hoc",
  },
  openGraph: {
    title: "Ebook & Khóa học tiếng Anh thực chiến | EngNest",
    description:
      "Tổng hợp Ebook tài liệu số và các khóa học tiếng Anh thực chiến trọn đời tại EngNest.",
    url: "/ebook-khoa-hoc",
  },
};

async function CatalogContent() {
  "use cache";
  cacheLife("minutes");
  const [courses, categories, settings] = await Promise.all([
    courseApi.getAll(undefined, { cached: true }),
    courseApi.getCategories({ cached: true }),
    siteSettingsApi.getPublicSettings({ cached: true }),
  ]);

  const landingContent = mergeLandingContent(settings.landing_content);

  return (
    <CoursesSection
      initialCourses={courses}
      categories={categories}
      defaultProductType={landingContent.catalogDefaultFilter}
      isAllPage
      usePageHeading
      className="bg-transparent py-6 sm:py-8"
    />
  );
}

export default function EbookAndCoursesPage() {
  return (
    <div className="w-full min-h-[75vh] bg-[#F8FAFC] pb-16">
      <div className="border-b border-slate-200/60 bg-white py-3.5">
        <Container>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Trang chủ</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Ebook &amp; Khóa học</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Container>
      </div>

      <React.Suspense
        fallback={
          <div className="flex min-h-[50vh] w-full items-center justify-center">
            <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        }
      >
        <CatalogContent />
      </React.Suspense>
    </div>
  );
}
