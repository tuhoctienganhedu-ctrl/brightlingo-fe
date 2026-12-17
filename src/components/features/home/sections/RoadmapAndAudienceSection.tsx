import { Check } from "lucide-react";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";
import {
  DEFAULT_LANDING_CONTENT,
  ROADMAP_SECTION_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

export interface RoadmapAndAudienceSectionProps {
  content?: LandingContentConfig["roadmapAndAudience"];
}

export function RoadmapAndAudienceSection({
  content = DEFAULT_LANDING_CONTENT.roadmapAndAudience,
}: RoadmapAndAudienceSectionProps = {}) {
  const visibleStages = content.roadmapStages.filter((stage) =>
    stage.title.trim(),
  );
  const visibleRoutineSlots = content.routineSlots.filter((slot) =>
    slot.periodTitle.trim(),
  );
  const visibleAudienceGroups = content.audienceGroups.filter((group) =>
    group.title.trim(),
  );
  const visibleNotSuitableReasons = content.notSuitableReasons.filter((reason) =>
    reason.trim(),
  );

  return (
    <>
      {/* Lộ trình 3 giai đoạn + Đường cong học tập */}
      <section
        id="lo-trinh"
        className="w-full scroll-mt-20 bg-cream py-12 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-sm font-semibold text-primary">
              {content.roadmapEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
              {content.roadmapTitle}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
              {content.roadmapDescription}
            </p>
          </div>

          {visibleStages.length > 0 && (
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              {visibleStages.map((stage) => (
                <li
                  key={stage.id}
                  className="rounded-2xl border border-border bg-white p-6"
                >
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full text-lg font-bold text-white",
                      stage.isHighlighted ? "bg-accent" : "bg-primary",
                    )}
                  >
                    {stage.stepNumber}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ol>
          )}

          {/* Biểu đồ đường cong học tập */}
          <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-muted p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
            <div className="rounded-2xl bg-white p-4 sm:p-5">
              <svg
                viewBox="0 0 480 220"
                role="img"
                aria-label={ROADMAP_SECTION_CONTENT.curveAriaLabel}
                className="block h-auto w-full"
              >
                <rect
                  x="20"
                  y="20"
                  width="170"
                  height="180"
                  rx="10"
                  fill="#E8873A"
                  fillOpacity="0.14"
                />
                <path d="M20 200 H470" stroke="#9A8F7C" strokeWidth="2" />
                <path
                  d="M20 192 C110 190 160 186 215 146 S330 48 385 38 S445 32 468 30"
                  fill="none"
                  stroke="#0B6E6E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <text
                  x="32"
                  y="46"
                  fontSize="14"
                  fontWeight="700"
                  fill="#B4531A"
                >
                  {content.curveBadgeLabel}
                </text>
              </svg>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-ink">
                {content.curveHeading}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:text-[17px]">
                {content.curveDescription}
              </p>
              <p className="mt-3 text-base font-semibold text-primary">
                {content.curveTakeaway}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Một ngày tiếng Anh cho người bận */}
      <section className="w-full border-t border-border bg-white py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#FCE9D8] px-3 py-1 text-sm font-semibold text-price">
              {content.routineEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
              {content.routineTitle}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground lg:text-lg">
              {content.routineDescription}
            </p>
          </div>

          {visibleRoutineSlots.length > 0 && (
            <div
              className={cn(
                "mt-8 grid grid-cols-1 gap-5 lg:gap-6",
                visibleRoutineSlots.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-3",
              )}
            >
              {visibleRoutineSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-2xl border border-border bg-cream p-6 sm:p-7"
                >
                  <h3 className="text-xl font-bold text-primary">
                    {slot.periodTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {slot.activities
                      .filter((activity) => activity.trim())
                      .map((activity, actIdx) => (
                        <li
                          key={`${slot.id}-act-${actIdx}`}
                          className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink"
                        >
                          <Check
                            className="mt-1 size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {(content.fiveMinutesLead.trim() || content.fiveMinutesBody.trim()) && (
            <div className="mt-7 rounded-2xl bg-ink p-6 text-base leading-relaxed text-white sm:p-7 lg:text-[17px]">
              <strong className="font-bold text-[#F6B76B]">
                {content.fiveMinutesLead}
              </strong>{" "}
              {content.fiveMinutesBody}
            </div>
          )}
        </Container>
      </section>

      {/* Dành cho ai + Chưa phù hợp nếu */}
      <section className="w-full border-t border-border bg-muted py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-sm font-semibold text-primary">
              {content.audienceEyebrow}
            </span>
            <h2 className="mt-4 text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
              {content.audienceTitle}
            </h2>
          </div>

          {visibleAudienceGroups.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {visibleAudienceGroups.map((group) => (
                <article
                  key={group.id}
                  className="rounded-2xl border border-border bg-white p-6 sm:p-7"
                >
                  <h3 className="text-xl font-bold text-primary">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                    {group.description}
                  </p>
                </article>
              ))}
            </div>
          )}

          {visibleNotSuitableReasons.length > 0 && (
            <div className="mt-7 rounded-2xl border-2 border-dashed border-input bg-cream p-6 sm:p-7">
              <p className="text-base font-bold text-ink lg:text-lg">
                {content.notSuitableTitle}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                {visibleNotSuitableReasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
