import * as React from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Phone, ShieldCheck } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Container,
} from "@/components/common";
import { DirectCheckoutFlow } from "@/components/features/checkout";
import {
  getProductDetailHref,
  isEbookProduct,
} from "@/components/features/home/data/courses.data";
import { courseApi } from "@/lib/api/course";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { SUPPORT_INFO } from "@/lib/constants/site-config";

interface CheckoutPageProps {
  params: Promise<{ slug: string }>;
}

export const metadata: Metadata = {
  title: "Thanh toán đơn hàng",
  description:
    "Hoàn tất thanh toán VietQR tự động và nhận link tải Ebook / Khóa học qua email ngay sau 1–3 phút.",
  robots: {
    index: false,
    follow: false,
  },
};

async function CheckoutPageContent({ params }: CheckoutPageProps) {
  const { slug } = await params;

  // Luôn lấy dữ liệu sản phẩm tươi từ Backend để đảm bảo giá bán, loại sản phẩm và trạng thái PUBLISHED chính xác tuyệt đối
  const [course, settings] = await Promise.all([
    courseApi.getBySlug(slug, { cached: false }),
    siteSettingsApi.getPublicSettings({ cached: false }),
  ]);

  // Kiểm tra 301 redirect chỉ khi slug không tồn tại trong DB, tránh vòng lặp vô hạn khi đổi slug qua lại
  if (!course) {
    const matchedRedirect = (settings.redirects_301 || []).find(
      (r) =>
        r.from === `/khoa-hoc/${slug}` ||
        r.from === `/ebook/${slug}` ||
        r.from === `/checkout/${slug}` ||
        r.from === `khoa-hoc/${slug}` ||
        r.from === `ebook/${slug}` ||
        r.from === `/${slug}`,
    );
    if (matchedRedirect?.to) {
      const redirectedSlug = matchedRedirect.to
        .replace(/^\/(khoa-hoc|ebook|checkout)\//, "")
        .replace(/^\//, "")
        .replace(/\/+$/, "");
      if (redirectedSlug && redirectedSlug !== slug) {
        redirect(`/checkout/${redirectedSlug}`);
      }
    }
    notFound();
  }

  if (course.slug && course.slug !== slug) {
    redirect(`/checkout/${course.slug}`);
  }

  const isEbook = isEbookProduct(course);
  const hotline = settings.hotline || SUPPORT_INFO.hotline;
  const workingHours = settings.working_hours || SUPPORT_INFO.workingHours;
  const shortTitle = course.title.split("–")[0]?.trim() || course.title;

  return (
    <div className="w-full min-h-[80vh] bg-cream py-6 pb-16 sm:py-10">
      <Container className="max-w-4xl">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Trang chủ</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/ebook-khoa-hoc">Ebook &amp; Khóa học</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                href={getProductDetailHref(course)}
                className="max-w-[180px] truncate sm:max-w-[260px]"
              >
                {shortTitle}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {isEbook ? "Thanh toán Ebook" : "Thanh toán khóa học"}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <DirectCheckoutFlow course={course} mode="page" />

        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-border bg-white px-5 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-ink">
            <ShieldCheck className="size-5 shrink-0 text-primary" />
            <span>
              Thanh toán VietQR tự động 24/7 — gửi link{" "}
              <strong>{isEbook ? "tải Ebook & quà tặng" : "truy cập khóa học"}</strong>{" "}
              qua email ngay sau 1–3 phút.
            </span>
          </div>
          <a
            href={`tel:${hotline.replace(/\s/g, "")}`}
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary hover:underline"
          >
            <Phone className="size-4" />
            Hỗ trợ: {hotline} ({workingHours})
          </a>
        </div>
      </Container>
    </div>
  );
}

export default function DirectCheckoutPage(props: CheckoutPageProps) {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-[75vh] w-full items-center justify-center bg-cream">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <CheckoutPageContent {...props} />
    </React.Suspense>
  );
}
