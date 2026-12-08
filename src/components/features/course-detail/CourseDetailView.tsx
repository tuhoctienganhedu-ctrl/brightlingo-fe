"use client";

import * as React from "react";
import { Container } from "@/components/common";
import { HorizontalPromoBanner } from "@/components/common/BannerSlot";
import { CourseBreadcrumb } from "./components/CourseBreadcrumb";
import { VideoDemoModal } from "./components/VideoDemoModal";
import { CheckoutDialog } from "./components/CheckoutDialog";
import { CourseHeroSection } from "./sections/CourseHeroSection";
import { CourseBenefitsSection } from "./sections/CourseBenefitsSection";
import { CourseCurriculumSection } from "./sections/CourseCurriculumSection";
import { CourseEmailDeliverySection } from "./sections/CourseEmailDeliverySection";
import { CourseFaqSection } from "./sections/CourseFaqSection";
import { CoursePurchaseSection } from "./sections/CoursePurchaseSection";
import { EbookLandingDetailContent } from "./sections/EbookLandingDetailContent";
import { courseApi } from "@/lib/api/course";
import {
  isEbookProduct,
  stripBrandTitleSuffix,
} from "@/components/features/home/data/courses.data";
import type { LandingContentConfig } from "@/components/features/home/data/landing-content.data";
import type { BannerItemConfig } from "@/lib/api/site-settings";
import type { CourseDetail } from "./types";

interface CourseDetailViewProps {
  course: CourseDetail;
  bottomBanner?: BannerItemConfig | null;
  /** Khi là Ebook chủ lực Landing Page, đồng bộ nội dung cột trái theo Landing Page Trang chủ */
  landingContent?: LandingContentConfig;
  /** FAQ mặc định từ CMS (dùng fallback nếu sản phẩm chưa có FAQ riêng) */
  siteFaqs?: Array<{ question: string; answer: string }>;
  /** Hotline từ CMS */
  hotline?: string;
}

export function CourseDetailView({
  course,
  bottomBanner,
  landingContent,
  siteFaqs,
  hotline,
}: CourseDetailViewProps) {
  const [isVideoModalOpen, setIsVideoModalOpen] = React.useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const isEbook = isEbookProduct(course);

  React.useEffect(() => {
    if (course?.slug) {
      courseApi.trackView(course.slug);
    }
    const rawTitle = course?.seoTitle || course?.title;
    if (rawTitle) {
      document.title = `${stripBrandTitleSuffix(rawTitle)} | EngNest`;
    }
  }, [course?.slug, course?.seoTitle, course?.title]);

  return (
    // pb lớn trên mobile để chừa chỗ cho thanh "Mua khóa học" cố định
    <div className="w-full bg-cream pb-32 lg:pb-24">
      <Container>
        <CourseBreadcrumb
          categoryName={course.categoryName}
          courseTitle={course.title.split("–")[0]?.trim() || course.title}
        />

        {/* Layout 2 cột: trái là nội dung, phải là thẻ giá sticky */}
        <div className="mt-2 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_340px] lg:gap-8">
          <div className="flex min-w-0 flex-col gap-6">
            <CourseHeroSection
              course={course}
              onOpenVideoDemo={() => setIsVideoModalOpen(true)}
            />
            {landingContent ? (
              <>
                <EbookLandingDetailContent landingContent={landingContent} />
                <CourseCurriculumSection
                  curriculum={course.curriculum}
                  isEbook={isEbook}
                />
              </>
            ) : (
              <>
                <CourseBenefitsSection
                  benefits={course.benefits}
                  isEbook={isEbook}
                />
                <CourseCurriculumSection
                  curriculum={course.curriculum}
                  isEbook={isEbook}
                />
                <CourseEmailDeliverySection isEbook={isEbook} />
              </>
            )}
            <CourseFaqSection
              isEbook={isEbook}
              faqs={
                Array.isArray(course.faqs) && course.faqs.length > 0
                  ? course.faqs.map((f, idx) => ({
                      id: f.id || `faq-${idx}`,
                      question: f.question,
                      answer: f.answer,
                    }))
                  : Array.isArray(siteFaqs) && siteFaqs.length > 0
                    ? siteFaqs.map((f, idx) => ({
                        id: `site-faq-${idx}`,
                        question: f.question,
                        answer: f.answer,
                      }))
                    : undefined
              }
            />
            {bottomBanner && (
              <HorizontalPromoBanner banner={bottomBanner} compact />
            )}
          </div>

          <CoursePurchaseSection
            course={course}
            onBuy={() => setIsCheckoutOpen(true)}
            hotline={hotline}
          />
        </div>
      </Container>

      <CheckoutDialog
        course={course}
        open={isCheckoutOpen}
        onOpenChange={setIsCheckoutOpen}
      />

      <VideoDemoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title={course.videoDemoTitle}
        subtitle={course.videoDemoSubtitle}
        videoUrl={course.videoUrl}
        coverImage={course.image}
      />
    </div>
  );
}
