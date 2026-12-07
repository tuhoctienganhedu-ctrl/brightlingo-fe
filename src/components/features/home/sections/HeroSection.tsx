import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Gift,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { IMAGES } from "@/lib/constants/images";
import type { BannerItemConfig } from "@/lib/api/site-settings";
import {
  DEFAULT_LANDING_CONTENT,
  HERO_LANDING_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

const HERO_FEATURE_ICONS: readonly LucideIcon[] = [BookOpen, Clock, Gift];

export interface HeroSectionProps {
  banner?: BannerItemConfig | null;
  content?: LandingContentConfig["hero"];
  /** Đường dẫn Direct Checkout đồng bộ từ sản phẩm chủ lực trong DB (/checkout/[slug]) */
  checkoutHref?: string;
  /** Giá bán đồng bộ từ DB (VD: 199.000đ) để tránh lệch giữa Banner và Checkout */
  syncedPriceText?: string;
}

export function HeroSection({
  banner,
  content,
  checkoutHref,
  syncedPriceText,
}: HeroSectionProps = {}) {
  const heroExtra = content ?? DEFAULT_LANDING_CONTENT.hero;
  const hasCustomBannerTitle = Boolean(banner?.title?.trim());
  const rawTitle = banner?.title?.trim() || "";
  const dashMatch = hasCustomBannerTitle
    ? rawTitle.match(/^(.*?)\s*([–—-])\s*(.+)$/)
    : null;

  const titleMain = hasCustomBannerTitle
    ? dashMatch
      ? dashMatch[1]
      : rawTitle
    : HERO_LANDING_CONTENT.titleMain;
  const titleHighlight = hasCustomBannerTitle
    ? dashMatch
      ? `${dashMatch[2]} ${dashMatch[3]}`
      : ""
    : HERO_LANDING_CONTENT.titleHighlight;

  const badgeText =
    banner?.badgeText?.trim() || HERO_LANDING_CONTENT.badgeText;
  const customSubtitle = banner?.subtitle?.trim() || "";
  const rawCtaText =
    banner?.ctaText?.trim() || HERO_LANDING_CONTENT.primaryCtaText;
  const ctaText =
    syncedPriceText && /\d{1,3}(?:[.,]\d{3})+\s*đ/i.test(rawCtaText)
      ? rawCtaText.replace(/\d{1,3}(?:[.,]\d{3})+\s*đ/i, syncedPriceText)
      : rawCtaText;
  const rawBannerLink = banner?.ctaLink?.trim() || "";
  const isLegacyCoursesAnchor =
    !rawBannerLink ||
    rawBannerLink === "/#khoa-hoc-noi-bat" ||
    rawBannerLink === "#khoa-hoc-noi-bat";
  const ctaLink = checkoutHref
    ? isLegacyCoursesAnchor || rawBannerLink.startsWith("/checkout/")
      ? checkoutHref
      : rawBannerLink
    : rawBannerLink || HERO_LANDING_CONTENT.primaryCtaHref;
  const altText =
    banner?.altText?.trim() || HERO_LANDING_CONTENT.coverAlt;
  const desktopImage = banner?.desktopImage?.trim() || "";
  const mobileImage = banner?.mobileImage?.trim() || desktopImage;

  const ctaTargetProps = banner?.openInNewTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  const visibleMetaPills = heroExtra.metaPills.filter((pill) => pill.trim());
  const visibleBonusTags = heroExtra.bonusTags.filter((tag) =>
    tag.title.trim(),
  );
  const visibleHighlights = heroExtra.featureHighlights.filter((item) =>
    item.title.trim(),
  );

  return (
    <section className="w-full bg-cream">
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Nội dung chính */}
          <div>
            <span className="inline-flex rounded-full bg-mint px-3.5 py-1.5 text-sm font-semibold text-primary">
              {badgeText}
            </span>
            <h1 className="mt-4 text-[34px] font-bold leading-[1.2] text-ink lg:text-[48px] lg:leading-[1.15]">
              {titleMain}{" "}
              {titleHighlight && (
                <span className="text-primary">{titleHighlight}</span>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
              {customSubtitle ? (
                customSubtitle
              ) : (
                <>
                  {HERO_LANDING_CONTENT.subtitlePrefix}
                  <strong className="font-semibold text-ink">
                    {HERO_LANDING_CONTENT.bookTitle}
                  </strong>
                  {HERO_LANDING_CONTENT.subtitleSuffix}
                </>
              )}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ctaLink}
                {...ctaTargetProps}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-primary px-7 text-base font-semibold text-white transition-colors hover:bg-primary/90 sm:text-lg"
              >
                {ctaText}
                <ArrowRight className="size-5 shrink-0" />
              </Link>
              {heroExtra.secondaryCtaText.trim() && (
                <Link
                  href={heroExtra.secondaryCtaHref || "/#noi-dung"}
                  className="inline-flex h-14 items-center justify-center rounded-lg border-[1.5px] border-primary bg-white px-7 text-base font-semibold text-primary transition-colors hover:bg-mint sm:text-lg"
                >
                  {heroExtra.secondaryCtaText}
                </Link>
              )}
            </div>

            {visibleMetaPills.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {visibleMetaPills.map((pillLabel) => (
                  <span
                    key={pillLabel}
                    className="inline-flex items-center rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-semibold text-ink"
                  >
                    {pillLabel}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Ảnh bìa Ebook + thẻ nổi quà tặng */}
          <div className="relative pb-6 sm:pb-8">
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-3xl border border-border bg-mint p-6 sm:p-8">
              {desktopImage ? (
                <picture className="h-full w-full">
                  {mobileImage && (
                    <source media="(max-width: 767px)" srcSet={mobileImage} />
                  )}
                  <img
                    src={desktopImage}
                    alt={altText}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </picture>
              ) : (
                <div className="relative h-full w-full max-w-[270px] sm:max-w-[290px]">
                  <Image
                    src={IMAGES.EBOOK_LANDING.COVER}
                    alt={altText}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 290px, 70vw"
                    className="rounded-xl object-contain drop-shadow-xl"
                  />
                </div>
              )}
            </div>

            {visibleBonusTags.length > 0 && (
              <div className="relative -mt-8 mx-3 space-y-2 rounded-2xl border border-border bg-white p-4 shadow-lg sm:absolute sm:bottom-0 sm:left-6 sm:right-6 sm:mx-0 sm:mt-0">
                {visibleBonusTags.map((giftTag) => (
                  <div
                    key={giftTag.id}
                    className="flex items-center gap-2.5 text-sm sm:text-[15px]"
                  >
                    <span className="shrink-0 rounded-md bg-[#FCE9D8] px-2 py-0.5 text-xs font-bold text-price">
                      {giftTag.label}
                    </span>
                    <span className="font-semibold text-ink">
                      {giftTag.title}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 3 điểm nổi bật */}
        {visibleHighlights.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
            {visibleHighlights.map((highlight, index) => {
              const Icon = HERO_FEATURE_ICONS[index] ?? BookOpen;
              return (
                <div
                  key={highlight.id}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-mint text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base font-semibold text-ink">
                      {highlight.title}
                    </p>
                    <p className="mt-0.5 text-[15px] text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
