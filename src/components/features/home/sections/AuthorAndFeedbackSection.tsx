import Image from "next/image";
import { Container } from "@/components/common/Container";
import {
  DEFAULT_FEEDBACK_IMAGES_BY_ID,
  DEFAULT_LANDING_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

export interface AuthorAndFeedbackSectionProps {
  content?: LandingContentConfig["authorAndFeedback"];
}

export function AuthorAndFeedbackSection({
  content = DEFAULT_LANDING_CONTENT.authorAndFeedback,
}: AuthorAndFeedbackSectionProps = {}) {
  const visibleParagraphs = content.authorParagraphs.filter((text) =>
    text.trim(),
  );
  const resolvedFeedbackItems = content.feedbackItems
    .map((entry) => ({
      id: entry.id,
      alt: entry.alt,
      customUrl: entry.imageUrl.trim(),
      bundledImage: DEFAULT_FEEDBACK_IMAGES_BY_ID[entry.id],
    }))
    .filter((entry) => Boolean(entry.customUrl || entry.bundledImage));

  return (
    <>
      {/* Câu chuyện tác giả Trịnh Nhung */}
      <section
        id="tac-gia"
        className="w-full scroll-mt-20 bg-ink py-12 text-white sm:py-16 lg:py-20"
      >
        <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-[#F6B76B]">
              {content.authorEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-white lg:text-[38px]">
              {content.authorTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-white/85 lg:text-lg">
              {visibleParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {content.authorQuoteText.trim() && (
              <blockquote className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7">
                <p className="font-heading text-lg italic leading-relaxed text-white sm:text-xl">
                  {content.authorQuoteText}
                </p>
                {content.authorQuoteSource.trim() && (
                  <footer className="mt-3 text-sm font-semibold text-white/70">
                    {content.authorQuoteSource}
                  </footer>
                )}
              </blockquote>
            )}

            {(content.scienceTitle.trim() ||
              content.scienceDescription.trim()) && (
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7">
                <p className="text-base leading-relaxed text-white/85 lg:text-[17px]">
                  <strong className="font-bold text-white">
                    {content.scienceTitle}
                  </strong>{" "}
                  {content.scienceDescription}
                </p>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Phản hồi thực tế từ người đọc */}
      {resolvedFeedbackItems.length > 0 && (
        <section
          id="phan-hoi"
          className="w-full scroll-mt-20 bg-mint py-12 sm:py-16 lg:py-20"
        >
          <Container>
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold text-primary">
                {content.feedbackEyebrow}
              </span>
              <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
                {content.feedbackTitle}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
                {content.feedbackDescription}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
              {resolvedFeedbackItems.map((feedback) => (
                <figure
                  key={feedback.id}
                  className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
                >
                  {feedback.customUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={feedback.customUrl}
                      alt={feedback.alt}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  ) : (
                    feedback.bundledImage && (
                      <Image
                        src={feedback.bundledImage}
                        alt={feedback.alt}
                        loading="lazy"
                        sizes="(min-width: 768px) 48vw, 100vw"
                        className="h-auto w-full object-cover"
                      />
                    )
                  )}
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
