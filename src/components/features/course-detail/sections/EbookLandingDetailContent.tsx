"use client";

import * as React from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gift,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import type { LandingContentConfig } from "@/components/features/home/data/landing-content.data";

interface EbookLandingDetailContentProps {
  landingContent: LandingContentConfig;
}

/**
 * Nội dung chi tiết cô đọng (3 khối chính) đồng bộ trực tiếp từ Landing Page Trang chủ,
 * đặt trong cột trái của trang /ebook/[slug] bên cạnh thẻ Mua ngay sticky ở cột phải.
 */
export function EbookLandingDetailContent({
  landingContent,
}: EbookLandingDetailContentProps) {
  const { hero, authorAndFeedback, roadmapAndAudience, bookContentAndGifts } =
    landingContent;

  const visibleHighlights = hero.featureHighlights.filter((item) =>
    item.title.trim(),
  );
  const visibleBundleItems = bookContentAndGifts.bundleIncludedItems.filter(
    (item) => item.trim(),
  );
  const visibleGifts = bookContentAndGifts.gifts.filter((gift) =>
    gift.title.trim(),
  );
  const visibleChapters = bookContentAndGifts.chapters.filter((chapter) =>
    chapter.title.trim(),
  );
  const visibleStages = roadmapAndAudience.roadmapStages.filter((stage) =>
    stage.title.trim(),
  );
  const visibleAudienceGroups = roadmapAndAudience.audienceGroups.filter(
    (group) => group.title.trim(),
  );
  const visibleNotSuitable = roadmapAndAudience.notSuitableReasons.filter(
    (reason) => reason.trim(),
  );
  const firstAuthorParagraph =
    authorAndFeedback.authorParagraphs.find((paragraph) => paragraph.trim()) ||
    "";

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Bạn nhận được gì từ Ebook & 2 Quà tặng */}
      <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <Gift className="size-3.5" aria-hidden="true" />
          {bookContentAndGifts.bundleEyebrow}
        </span>
        <h2 className="mt-3 text-[24px] font-bold leading-tight text-ink sm:text-[28px]">
          Bạn nhận được gì từ Ebook này?
        </h2>

        {visibleHighlights.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {visibleHighlights.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border/70 bg-cream p-3.5"
              >
                <p className="text-[15px] font-bold text-ink">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {visibleBundleItems.length > 0 && (
          <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {visibleBundleItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl bg-[#F4FAF8] p-3.5 text-[15px] font-semibold text-ink"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {visibleGifts.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {visibleGifts.map((gift) => (
              <div
                key={gift.id}
                className="rounded-xl bg-primary p-4 text-white"
              >
                <span className="inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F6B76B]">
                  {gift.badgeLabel}
                </span>
                <h3 className="mt-2 text-base font-bold leading-snug text-white">
                  {gift.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                  {gift.description}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-sm text-ink">
          <Mail
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>
            Thanh toán VietQR xong, hệ thống tự động gửi{" "}
            <strong>link tải trọn bộ Ebook + 2 Quà tặng + link Cộng đồng cùng học</strong>{" "}
            qua email trong 1–5 phút.
          </span>
        </div>
      </section>

      {/* 2. Mục lục 12 chương & Đọc thử Chương 1 */}
      {visibleChapters.length > 0 && (
        <section
          id="noi-dung"
          className="scroll-mt-24 rounded-2xl border border-border bg-white p-5 sm:p-7"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <BookOpen className="size-3.5" aria-hidden="true" />
            {bookContentAndGifts.chaptersEyebrow}
          </span>
          <h2 className="mt-3 text-[24px] font-bold leading-tight text-ink sm:text-[28px]">
            {bookContentAndGifts.chaptersTitle}
          </h2>
          {bookContentAndGifts.chaptersDescription.trim() && (
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
              {bookContentAndGifts.chaptersDescription}
            </p>
          )}

          <div className="mt-4 space-y-2">
            {visibleChapters.map((chapter, index) => (
              <details
                key={chapter.id}
                open={index === 0}
                className="group overflow-hidden rounded-xl border border-border bg-[#FBF8F3] transition-colors open:bg-cream"
              >
                <summary className="flex min-h-11 cursor-pointer items-center gap-3 px-4 py-2.5 text-left select-none">
                  <ChevronDown
                    className="size-4 shrink-0 text-primary transition-transform duration-200 -rotate-90 group-open:rotate-0"
                    aria-hidden="true"
                  />
                  <span className="w-7 shrink-0 text-sm font-bold text-price sm:text-base">
                    {chapter.chapterNumber}
                  </span>
                  <span className="flex-1 text-[15px] font-semibold text-ink">
                    {chapter.title}
                  </span>
                </summary>
                <div className="px-4 pb-3.5 pl-14 text-sm leading-relaxed text-muted-foreground">
                  {chapter.summary?.trim() && <p>{chapter.summary}</p>}
                  {Array.isArray(chapter.subItems) &&
                    chapter.subItems.some((item) => item.trim()) && (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/90">
                        {chapter.subItems
                          .map((item) => item.trim())
                          .filter(Boolean)
                          .map((subItem, subIdx) => (
                            <li key={`${chapter.id}-sub-${subIdx}`}>{subItem}</li>
                          ))}
                      </ul>
                    )}
                </div>
              </details>
            ))}
          </div>

          {bookContentAndGifts.previewChapterTitle.trim() && (
            <details className="group mt-4 overflow-hidden rounded-xl border border-primary/20 bg-[#F4FAF8]">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-4 py-3 font-semibold text-primary select-none">
                <span className="flex items-center gap-2 text-[15px]">
                  <Sparkles className="size-4 shrink-0" aria-hidden="true" />
                  Đọc thử {bookContentAndGifts.previewChapterLabel}:{" "}
                  {bookContentAndGifts.previewChapterTitle}
                </span>
                <ChevronDown
                  className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="space-y-3 border-t border-primary/15 bg-white p-4 text-[15px] leading-relaxed text-ink">
                {bookContentAndGifts.previewIntroParagraphs
                  .filter((paragraph) => paragraph.trim())
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                {bookContentAndGifts.previewHighlightsList.filter((item) =>
                  item.trim(),
                ).length > 0 && (
                  <div className="rounded-xl bg-cream p-3.5">
                    <p className="text-sm font-bold text-ink">
                      {bookContentAndGifts.previewHighlightsTitle}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                      {bookContentAndGifts.previewHighlightsList
                        .filter((item) => item.trim())
                        .map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 size-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                )}
              </div>
            </details>
          )}
        </section>
      )}

      {/* 3. Lộ trình 6 tháng, Đối tượng phù hợp & Tác giả */}
      {(visibleStages.length > 0 || visibleAudienceGroups.length > 0) && (
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-7">
          {visibleStages.length > 0 && (
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Clock className="size-3.5" aria-hidden="true" />
                {roadmapAndAudience.roadmapEyebrow}
              </span>
              <h2 className="mt-3 text-[24px] font-bold leading-tight text-ink sm:text-[28px]">
                {roadmapAndAudience.roadmapTitle}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {visibleStages.map((stage) => (
                  <div
                    key={stage.id}
                    className={
                      stage.isHighlighted
                        ? "rounded-xl bg-primary p-4 text-white"
                        : "rounded-xl border border-border bg-cream p-4 text-ink"
                    }
                  >
                    <span
                      className={
                        stage.isHighlighted
                          ? "inline-flex size-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white"
                          : "inline-flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white"
                      }
                    >
                      {stage.stepNumber}
                    </span>
                    <h3 className="mt-2 text-[15px] font-bold leading-snug">
                      {stage.title}
                    </h3>
                    <p
                      className={
                        stage.isHighlighted
                          ? "mt-1 text-xs leading-relaxed text-white/85 sm:text-sm"
                          : "mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                      }
                    >
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visibleAudienceGroups.length > 0 && (
            <div className="mt-6 border-t border-border pt-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Users className="size-3.5" aria-hidden="true" />
                {roadmapAndAudience.audienceEyebrow}
              </span>
              <h3 className="mt-2.5 text-lg font-bold text-ink sm:text-xl">
                {roadmapAndAudience.audienceTitle}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {visibleAudienceGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-border bg-cream p-3.5"
                  >
                    <h4 className="text-[15px] font-bold text-ink">
                      {group.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {group.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visibleNotSuitable.length > 0 && (
            <div className="mt-4 rounded-xl border border-[#F2D5BC] bg-[#FFF8F2] p-3.5">
              <p className="flex items-center gap-2 text-sm font-bold text-price">
                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                {roadmapAndAudience.notSuitableTitle}
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-ink/85">
                {visibleNotSuitable.map((reason) => (
                  <li key={reason} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-price" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(authorAndFeedback.authorQuoteText.trim() ||
            firstAuthorParagraph) && (
            <div className="mt-5 border-t border-border pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                {authorAndFeedback.authorEyebrow} ·{" "}
                {authorAndFeedback.authorQuoteSource || "Trịnh Nhung"}
              </p>
              {firstAuthorParagraph && (
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {firstAuthorParagraph}
                </p>
              )}
              {authorAndFeedback.authorQuoteText.trim() && (
                <blockquote className="mt-2.5 border-l-2 border-primary pl-3 font-heading text-[15px] italic text-ink">
                  {authorAndFeedback.authorQuoteText}
                </blockquote>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
