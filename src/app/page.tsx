import * as React from "react";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
import {
  HeroSection,
  PainAndCausesSection,
  ConnectedSpeechDemoSection,
  AuthorAndFeedbackSection,
  RoadmapAndAudienceSection,
  BookContentAndGiftsSection,
  CoursesSection,
  HowToBuySection,
  CommunitySection,
  FaqSection,
  ConsultationSection,
  DEFAULT_FAQ_ITEMS,
  mergeLandingContent,
} from "@/components/features/home";
import {
  AnnouncementBarBanner,
  HorizontalPromoBanner,
} from "@/components/common/BannerSlot";
import {
  formatCurrencyVND,
  isEbookProduct,
} from "@/components/features/home/data/courses.data";
import { siteSettingsApi } from "@/lib/api/site-settings";
import { courseApi } from "@/lib/api/course";

async function HomePageContent() {
  "use cache";
  cacheLife("minutes");
  const [settings, courses, categories] = await Promise.all([
    siteSettingsApi.getPublicSettings({ cached: true }),
    courseApi.getAll(undefined, { cached: true }),
    courseApi.getCategories({ cached: true }),
  ]);
  const activeBanners = settings.active_banners || {};
  const landingContent = mergeLandingContent(settings.landing_content);

  // Xác định sản phẩm thanh toán trực tiếp cho 3 nút CTA trên Banner/Landing:
  // 1. Ưu tiên khớp chính xác checkoutCourseSlug được chọn trong CMS
  // 2. Fallback sang Ebook đầu tiên đang PUBLISHED trong DB
  const configuredSlug = (landingContent.checkoutCourseSlug || "").trim().toLowerCase();
  const primaryCheckoutProduct =
    (configuredSlug
      ? courses.find((item) => item.slug.toLowerCase() === configuredSlug)
      : undefined) ||
    courses.find((item) => isEbookProduct(item));

  const primaryCheckoutHref = primaryCheckoutProduct
    ? `/checkout/${primaryCheckoutProduct.slug}`
    : undefined;
  const primaryCheckoutPriceText = primaryCheckoutProduct
    ? formatCurrencyVND(primaryCheckoutProduct.price)
    : undefined;

  const cmsFaqItems = (settings.faqs_list || [])
    .filter((faq) => faq.question?.trim() && faq.answer?.trim())
    .map((faq, index) => ({
      id: `faq-${index}`,
      question: faq.question,
      answer: faq.answer,
    }));

  const resolvedFaqItems =
    cmsFaqItems.length > 0 ? cmsFaqItems : DEFAULT_FAQ_ITEMS;

  const orderedSections = [...(settings.homepage_sections || [])]
    .filter((section) => section.enabled && !section.phase2)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {orderedSections.map((section) => {
        switch (section.id) {
          case "announcement":
            return (
              <AnnouncementBarBanner
                key={section.id}
                banner={activeBanners.announcement_bar}
              />
            );
          case "hero":
            return (
              <HeroSection
                key={section.id}
                banner={activeBanners.home_hero}
                content={landingContent.hero}
                checkoutHref={primaryCheckoutHref}
                syncedPriceText={primaryCheckoutPriceText}
              />
            );
          case "pain_causes":
            return (
              <PainAndCausesSection
                key={section.id}
                content={landingContent.painAndCauses}
              />
            );
          case "connected_speech":
            return (
              <ConnectedSpeechDemoSection
                key={section.id}
                content={landingContent.connectedSpeech}
              />
            );
          case "author_feedback":
            return (
              <AuthorAndFeedbackSection
                key={section.id}
                content={landingContent.authorAndFeedback}
              />
            );
          case "roadmap_audience":
            return (
              <RoadmapAndAudienceSection
                key={section.id}
                content={landingContent.roadmapAndAudience}
              />
            );
          case "book_content_gifts":
            return (
              <BookContentAndGiftsSection
                key={section.id}
                content={landingContent.bookContentAndGifts}
                checkoutHref={primaryCheckoutHref}
                syncedPriceText={primaryCheckoutPriceText}
              />
            );
          case "courses":
            return (
              <React.Fragment key={section.id}>
                <CoursesSection
                  initialCourses={courses}
                  categories={categories}
                  defaultProductType={landingContent.catalogDefaultFilter}
                />
                {activeBanners.home_after_courses && (
                  <HorizontalPromoBanner
                    banner={activeBanners.home_after_courses}
                  />
                )}
              </React.Fragment>
            );
          case "how_to_buy":
            return <HowToBuySection key={section.id} />;
          case "community":
            return (
              <CommunitySection
                key={section.id}
                settings={settings}
                banner={activeBanners.home_community}
                perks={landingContent.communityAndFinalCta.communityPerks}
              />
            );
          case "faq":
            return <FaqSection key={section.id} items={resolvedFaqItems} />;
          case "consultation":
            return (
              <ConsultationSection
                key={section.id}
                settings={settings}
                ctaContent={landingContent.communityAndFinalCta}
                bundleContent={landingContent.bookContentAndGifts}
                checkoutHref={primaryCheckoutHref}
                syncedPriceText={primaryCheckoutPriceText}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}

export default function HomePage() {
  return <HomePageContent />;
}
