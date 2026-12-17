import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Container } from "@/components/common/Container";
import {
  buildLegacyPreviewSections,
  DEFAULT_LANDING_CONTENT,
  type LandingContentConfig,
  type PreviewSectionItem,
} from "../data/landing-content.data";

export interface BookContentAndGiftsSectionProps {
  content?: LandingContentConfig["bookContentAndGifts"];
  /** Đường dẫn Direct Checkout đồng bộ từ sản phẩm chủ lực trong DB (/checkout/[slug]) */
  checkoutHref?: string;
  /** Giá bán đồng bộ từ DB (VD: 199.000đ) để khớp 100% giữa Banner và Checkout */
  syncedPriceText?: string;
}

export function BookContentAndGiftsSection({
  content = DEFAULT_LANDING_CONTENT.bookContentAndGifts,
  checkoutHref,
  syncedPriceText,
}: BookContentAndGiftsSectionProps = {}) {
  const resolveCtaHref = (rawHref?: string) => {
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

  const previewCtaHref = resolveCtaHref(content.previewFooterCtaHref);
  const bundleCtaHref = resolveCtaHref(content.bundleCtaHref);
  const resolvedBundlePrice = syncedPriceText || content.bundleDisplayPrice;
  const visibleChapters = content.chapters.filter((chapter) =>
    chapter.title.trim(),
  );
  const visibleGifts = content.gifts.filter((gift) => gift.title.trim());
  const visibleBundleItems = content.bundleIncludedItems.filter((item) =>
    item.trim(),
  );

  return (
    <>
      {/* Nội dung 12 chương (Accordion ngữ nghĩa <details>) */}
      {visibleChapters.length > 0 && (
        <section
          id="noi-dung"
          className="w-full scroll-mt-20 bg-white py-12 sm:py-16 lg:py-20"
          aria-labelledby="book-chapters-heading"
        >
          <Container className="max-w-4xl">
            <div>
              <span className="inline-flex rounded-full bg-mint px-3 py-1 text-sm font-semibold text-primary">
                {content.chaptersEyebrow}
              </span>
              <h2
                id="book-chapters-heading"
                className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]"
              >
                {content.chaptersTitle}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
                {content.chaptersDescription}
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {visibleChapters.map((chapter, index) => (
                <details
                  key={chapter.id}
                  open={index === 0}
                  className="ebook-disclosure group overflow-hidden rounded-xl border border-border bg-[#FBF8F3] transition-colors open:bg-cream"
                >
                  <summary className="flex min-h-14 cursor-pointer items-center gap-4 px-5 py-4 text-left select-none">
                    <ChevronDown
                      className="size-5 shrink-0 text-primary transition-transform duration-200 -rotate-90 group-open:rotate-0"
                      aria-hidden="true"
                    />
                    <span className="w-8 shrink-0 text-lg font-bold text-price">
                      {chapter.chapterNumber}
                    </span>
                    <span className="flex-1 text-base font-semibold text-ink lg:text-[17px]">
                      {chapter.title}
                    </span>
                  </summary>
                  <div className="px-5 pb-5 pl-14 text-[15px] leading-relaxed text-muted-foreground sm:pl-[84px] lg:text-base">
                    {chapter.summary?.trim() && <p>{chapter.summary}</p>}
                    {Array.isArray(chapter.subItems) &&
                      chapter.subItems.some((item) => item.trim()) && (
                        <ul className="mt-2.5 list-disc space-y-1 pl-5 text-ink/90">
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
          </Container>
        </section>
      )}

      {/* Đọc thử Chương 1 */}
      <section
        id="doc-thu"
        className="w-full scroll-mt-20 border-t border-border bg-cream py-12 sm:py-16 lg:py-20"
      >
        <Container className="max-w-4xl">
          <div>
            <span className="inline-flex rounded-full bg-[#FCE9D8] px-3 py-1 text-sm font-semibold text-price">
              {content.previewEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
              {content.previewTitle}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
              {content.previewDescription}
            </p>
          </div>

          <article className="mt-8 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {content.previewChapterLabel}
            </p>
            <h3 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
              {content.previewChapterTitle}
            </h3>

            {(() => {
              const introParagraphs = (content.previewIntroParagraphs || [])
                .map((text) => text.trim())
                .filter(Boolean);
              const highlightsList = (content.previewHighlightsList || [])
                .map((point) => point.trim())
                .filter(Boolean);
              const resolvedSections: PreviewSectionItem[] = Array.isArray(
                content.previewSections,
              )
                ? content.previewSections
                : buildLegacyPreviewSections(content);

              const renderSectionBody = (
                sec: PreviewSectionItem,
                insideDetails: boolean,
              ) => {
                const title = (sec.title || "").trim();
                const lead = (sec.lead || "").trim();
                const listIntro = (sec.listIntro || "").trim();
                const bullets = (sec.bullets || [])
                  .map((b) => b.trim())
                  .filter(Boolean);
                const closing = (sec.closingParagraphs || [])
                  .map((p) => p.trim())
                  .filter(Boolean);
                const calloutHeading = (sec.calloutHeading || "").trim();
                const calloutIntro = (sec.calloutIntro || "").trim();
                const calloutBullets = (sec.calloutBullets || [])
                  .map((b) => b.trim())
                  .filter(Boolean);

                return (
                  <>
                    {title && (
                      <h4
                        className={
                          insideDetails
                            ? "text-xl font-bold text-ink sm:text-2xl"
                            : "mt-8 text-xl font-bold text-ink sm:text-2xl"
                        }
                      >
                        {title}
                      </h4>
                    )}
                    {lead && (
                      <p className="mt-3 text-base leading-relaxed text-ink lg:text-[17px]">
                        {lead}
                      </p>
                    )}
                    {listIntro && (
                      <p className="mt-4 text-base leading-relaxed text-ink lg:text-[17px]">
                        {listIntro}
                      </p>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-ink lg:text-[17px]">
                        {bullets.map((bullet, bIndex) => (
                          <li key={`${sec.id}-b-${bIndex}`}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {closing.length > 0 && (
                      <div className="mt-4 space-y-4 text-base leading-relaxed text-ink lg:text-[17px]">
                        {closing.map((paragraph, pIndex) => (
                          <p key={`${sec.id}-p-${pIndex}`}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                    {calloutHeading && (
                      <h5 className="mt-7 text-lg font-bold text-primary">
                        {calloutHeading}
                      </h5>
                    )}
                    {calloutIntro && (
                      <p className="mt-2 text-base leading-relaxed text-ink lg:text-[17px]">
                        {calloutIntro}
                      </p>
                    )}
                    {calloutBullets.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-ink lg:text-[17px]">
                        {calloutBullets.map((goal, gIndex) => (
                          <li key={`${sec.id}-g-${gIndex}`}>{goal}</li>
                        ))}
                      </ul>
                    )}
                  </>
                );
              };

              return (
                <>
                  {introParagraphs.length > 0 && (
                    <div className="mt-5 space-y-4 text-base leading-relaxed text-ink lg:text-[17px]">
                      {introParagraphs.map((paragraph, index) => (
                        <p key={`${index}-${paragraph}`}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {highlightsList.length > 0 && (
                    <div className="mt-7 rounded-2xl bg-mint p-5 sm:p-6">
                      {content.previewHighlightsTitle?.trim() && (
                        <p className="font-bold text-primary">
                          {content.previewHighlightsTitle}
                        </p>
                      )}
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink lg:text-base">
                        {highlightsList.map((point, index) => (
                          <li key={`${index}-${point}`}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {resolvedSections.map((sec) => {
                    const hasAnyContent =
                      Boolean(sec.title?.trim()) ||
                      Boolean(sec.lead?.trim()) ||
                      (sec.bullets || []).some((b) => b.trim()) ||
                      (sec.closingParagraphs || []).some((p) => p.trim()) ||
                      Boolean(sec.calloutHeading?.trim()) ||
                      Boolean(sec.calloutIntro?.trim()) ||
                      (sec.calloutBullets || []).some((g) => g.trim());

                    if (!hasAnyContent) return null;

                    if (sec.isCollapsible) {
                      return (
                        <details
                          key={sec.id}
                          className="ebook-disclosure group mt-7 border-t border-border pt-6"
                        >
                          <summary className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border-[1.5px] border-primary bg-white px-5 text-base font-semibold text-primary transition-colors hover:bg-mint select-none">
                            <ChevronDown
                              className="size-4 shrink-0 transition-transform duration-200 -rotate-90 group-open:rotate-0"
                              aria-hidden="true"
                            />
                            <span>
                              {sec.expandLabel?.trim() ||
                                content.previewExpandLabel ||
                                "Đọc tiếp"}
                            </span>
                          </summary>
                          <div className="mt-5">
                            {renderSectionBody(sec, true)}
                          </div>
                        </details>
                      );
                    }

                    return (
                      <div key={sec.id}>{renderSectionBody(sec, false)}</div>
                    );
                  })}
                </>
              );
            })()}
          </article>

          <div className="mt-8 text-center">
            <p className="text-base font-semibold text-ink sm:text-lg">
              {content.previewFooterPrompt}
            </p>
            <Link
              href={previewCtaHref}
              className="mt-4 inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-base font-semibold text-white transition-colors hover:bg-primary/90 sm:text-lg"
            >
              {content.previewFooterCtaText}
              <ArrowRight className="size-5 shrink-0" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Quà tặng kèm + Trọn bộ nhận được */}
      <section
        id="qua-tang"
        className="w-full scroll-mt-20 bg-primary py-12 text-white sm:py-16 lg:py-20"
      >
        <Container>
          {visibleGifts.length > 0 && (
            <>
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-[#F6B76B]">
                  {content.giftsEyebrow}
                </span>
                <h2 className="mt-4 text-[28px] font-bold leading-tight text-white lg:text-[38px]">
                  {content.giftsTitle}
                </h2>
                <p className="mt-3 text-[17px] leading-relaxed text-white/85 lg:text-lg">
                  {content.giftsDescription}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
                {visibleGifts.map((gift) => (
                  <div
                    key={gift.id}
                    className="rounded-2xl border border-white/20 bg-ink/40 p-6 sm:p-8"
                  >
                    <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                      {gift.badgeLabel}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold leading-snug text-white">
                      {gift.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-white/85">
                      {gift.description}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Tóm tắt trọn bộ nhận được */}
          {visibleBundleItems.length > 0 && (
            <div
              id="dat-mua"
              className="mx-auto mt-10 max-w-3xl scroll-mt-24 rounded-3xl border border-white/20 bg-ink p-6 text-center sm:p-10"
            >
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F6B76B]">
                {content.bundleEyebrow}
              </span>

              <ul className="mx-auto mt-6 max-w-lg space-y-3 text-left">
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

              <p className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {resolvedBundlePrice}
              </p>
              <p className="mt-2 text-base text-white/80">
                {content.bundleDailyBreakdownNote}
              </p>
              <Link
                href={bundleCtaHref}
                className="mt-6 inline-flex h-14 items-center justify-center gap-2 rounded-lg bg-accent px-8 text-base font-bold text-white transition-colors hover:bg-accent/90 sm:text-lg"
              >
                {content.bundleCtaText}
                <ArrowRight className="size-5 shrink-0" />
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
