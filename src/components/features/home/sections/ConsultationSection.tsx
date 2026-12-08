import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Mail, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";
import { SUPPORT_INFO } from "@/lib/constants/site-config";
import type { PublicSiteSettings } from "@/lib/api/site-settings";
import {
  DEFAULT_LANDING_CONTENT,
  FINAL_CTA_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

export interface ConsultationSectionProps {
  id?: string;
  className?: string;
  title?: string;
  description?: string;
  ctaContent?: LandingContentConfig["communityAndFinalCta"];
  bundleContent?: LandingContentConfig["bookContentAndGifts"];
  /** Đường dẫn Direct Checkout đồng bộ từ sản phẩm chủ lực trong DB (/checkout/[slug]) */
  checkoutHref?: string;
  /** Giá bán đồng bộ từ DB (VD: 199.000đ) */
  syncedPriceText?: string;
  settings?: PublicSiteSettings;
}

const LEGACY_FORM_PROMPT_SENTENCE =
  "Để lại thông tin nếu cần hỗ trợ chọn lộ trình phù hợp.";

export function ConsultationSection({
  id = "tu-van",
  className,
  title,
  description,
  ctaContent,
  bundleContent = DEFAULT_LANDING_CONTENT.bookContentAndGifts,
  checkoutHref,
  syncedPriceText,
  settings,
}: ConsultationSectionProps) {
  const hotline = settings?.hotline || SUPPORT_INFO.hotline;
  const email = settings?.support_email || SUPPORT_INFO.email;
  const workingHours = settings?.working_hours || SUPPORT_INFO.workingHours;

  const resolvedTitle =
    title || ctaContent?.finalCtaTitle || FINAL_CTA_CONTENT.title;
  const rawDescription =
    description ||
    ctaContent?.finalCtaDescription ||
    FINAL_CTA_CONTENT.description;
  const resolvedDescription = rawDescription.includes(
    LEGACY_FORM_PROMPT_SENTENCE,
  )
    ? rawDescription
        .replace(
          LEGACY_FORM_PROMPT_SENTENCE,
          "Liên hệ Hotline/Zalo bên dưới nếu bạn cần hỗ trợ chọn lộ trình phù hợp.",
        )
        .trim()
    : rawDescription;
  const resolvedQuote =
    ctaContent?.finalCtaQuoteText ?? FINAL_CTA_CONTENT.quoteText;
  const resolvedAuthor =
    ctaContent?.finalCtaAuthorName ?? FINAL_CTA_CONTENT.authorName;

  const resolveBundleHref = (rawHref?: string) => {
    const clean = (rawHref || "").trim();
    const isLegacyAnchor =
      !clean ||
      clean === "/#khoa-hoc-noi-bat" ||
      clean === "#khoa-hoc-noi-bat";
    if (checkoutHref && (isLegacyAnchor || clean.startsWith("/checkout/"))) {
      return checkoutHref;
    }
    return clean || checkoutHref || "/#khoa-hoc-noi-bat";
  };

  const bundleCtaHref = resolveBundleHref(bundleContent.bundleCtaHref);
  const resolvedBundlePrice =
    syncedPriceText || bundleContent.bundleDisplayPrice;
  const visibleBundleItems = bundleContent.bundleIncludedItems.filter((item) =>
    item.trim(),
  );

  return (
    <section
      id={id}
      className={cn(
        "w-full scroll-mt-20 bg-white pb-12 sm:pb-16 lg:pb-20",
        className,
      )}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-primary p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:p-14">
          <div>
            <h2 className="text-[28px] font-bold leading-tight lg:text-[38px]">
              {resolvedTitle}
            </h2>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-white/85 lg:text-lg">
              {resolvedDescription}
            </p>
            {resolvedQuote.trim() && (
              <blockquote className="mt-5 border-l-2 border-white/40 pl-4">
                <p className="font-heading text-lg italic text-white/95">
                  {resolvedQuote}
                </p>
                {resolvedAuthor.trim() && (
                  <footer className="mt-1 text-sm font-medium text-white/75">
                    — {resolvedAuthor}
                  </footer>
                )}
              </blockquote>
            )}
            <ul className="mt-6 space-y-3 text-base">
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0" />
                <span>
                  Hotline / Zalo: <strong>{hotline}</strong>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0" />
                {email}
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-5 shrink-0" />
                {workingHours}
              </li>
            </ul>
          </div>

          <div className="w-full rounded-3xl border border-white/20 bg-ink p-6 text-center shadow-xl sm:p-8 lg:p-10">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F6B76B]">
              {bundleContent.bundleEyebrow}
            </span>

            {visibleBundleItems.length > 0 && (
              <ul className="mx-auto mt-6 max-w-md space-y-3 text-left">
                {visibleBundleItems.map((includedItem) => (
                  <li
                    key={includedItem}
                    className="flex items-start gap-3 text-base font-semibold text-white"
                  >
                    <Check
                      className="mt-1 size-5 shrink-0 text-[#F6B76B]"
                      aria-hidden="true"
                    />
                    <span>{includedItem}</span>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {resolvedBundlePrice}
            </p>
            <p className="mt-2 text-base text-white/80">
              {bundleContent.bundleDailyBreakdownNote}
            </p>
            <Link
              href={bundleCtaHref}
              className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3 text-base font-bold text-white transition-colors hover:bg-accent/90 sm:w-auto sm:text-lg"
            >
              {bundleContent.bundleCtaText}
              <ArrowRight className="size-5 shrink-0" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
