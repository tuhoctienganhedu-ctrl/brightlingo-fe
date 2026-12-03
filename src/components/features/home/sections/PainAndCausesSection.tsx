import { Container } from "@/components/common/Container";
import {
  DEFAULT_LANDING_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

export interface PainAndCausesSectionProps {
  content?: LandingContentConfig["painAndCauses"];
}

export function PainAndCausesSection({
  content = DEFAULT_LANDING_CONTENT.painAndCauses,
}: PainAndCausesSectionProps = {}) {
  const visiblePainPoints = content.painPoints.filter((item) =>
    item.description.trim(),
  );
  const visibleCauses = content.causes.filter((item) => item.title.trim());

  return (
    <>
      {/* Khối 1: Nỗi đau người học */}
      <section
        id="noi-dau"
        className="w-full scroll-mt-20 border-t border-border bg-muted py-12 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#FCE9D8] px-3 py-1 text-sm font-semibold text-price">
              {content.painEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
              {content.painTitle}
            </h2>
          </div>

          {visiblePainPoints.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {visiblePainPoints.map((painPoint) => (
                <div
                  key={painPoint.id}
                  className="rounded-2xl border border-border bg-white p-6"
                >
                  <span className="text-sm font-bold tracking-wider text-price">
                    {painPoint.orderLabel}
                  </span>
                  <p className="mt-2.5 text-base font-semibold leading-relaxed text-ink">
                    {painPoint.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {content.painCalloutBody.trim() && (
            <div className="mt-8 rounded-3xl bg-ink p-6 text-white sm:p-8 lg:p-10">
              <p className="text-lg text-white/80 lg:text-xl">
                {content.painCalloutLead}
                <em className="font-heading text-white">
                  {content.painCalloutQuote}
                </em>
              </p>
              <p className="mt-3 text-lg font-bold leading-relaxed text-white lg:text-[21px]">
                {content.painCalloutBody}
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Khối 2: 3 nguyên nhân gốc rễ */}
      <section
        id="giai-phap"
        className="w-full scroll-mt-20 bg-white py-12 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-sm font-semibold text-primary">
              {content.causesEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
              {content.causesTitle}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
              {content.causesDescription}
            </p>
          </div>

          {visibleCauses.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
              {visibleCauses.map((cause) => (
                <article
                  key={cause.id}
                  className="flex flex-col rounded-2xl border border-border bg-cream p-6 sm:p-7"
                >
                  <span className="text-xs font-bold tracking-wider text-price">
                    {cause.badgeLabel}
                  </span>
                  <h3 className="mt-2.5 text-xl font-bold leading-snug text-ink">
                    {cause.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                    {cause.problem}
                  </p>
                  <p className="mt-auto pt-4 text-[15px] font-semibold leading-relaxed text-primary lg:text-base">
                    {cause.solution}
                  </p>
                </article>
              ))}
            </div>
          )}

          {content.quoteText.trim() && (
            <blockquote className="mt-8 rounded-r-2xl border-y border-r border-l-4 border-border border-l-accent bg-cream p-6 sm:p-8">
              <p className="font-heading text-xl italic leading-relaxed text-ink lg:text-2xl">
                {content.quoteText}
              </p>
              {content.quoteSource.trim() && (
                <footer className="mt-3 text-sm font-semibold text-muted-foreground">
                  {content.quoteSource}
                </footer>
              )}
            </blockquote>
          )}
        </Container>
      </section>
    </>
  );
}
