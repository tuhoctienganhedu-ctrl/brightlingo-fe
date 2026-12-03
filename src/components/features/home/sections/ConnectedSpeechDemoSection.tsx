"use client";

import * as React from "react";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";
import {
  DEFAULT_LANDING_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

export interface ConnectedSpeechDemoSectionProps {
  content?: LandingContentConfig["connectedSpeech"];
}

export function ConnectedSpeechDemoSection({
  content = DEFAULT_LANDING_CONTENT.connectedSpeech,
}: ConnectedSpeechDemoSectionProps = {}) {
  const validExamples = content.examples.filter((item) =>
    item.chipLabel.trim(),
  );

  const [selectedExampleId, setSelectedExampleId] = React.useState<string>(
    validExamples[0]?.id ?? "",
  );

  if (validExamples.length === 0) {
    return null;
  }

  const selectedExample =
    validExamples.find((item) => item.id === selectedExampleId) ??
    validExamples[0];

  return (
    <section
      id="tieng-anh-that"
      className="w-full scroll-mt-20 bg-white pb-12 sm:pb-16 lg:pb-20"
    >
      <Container>
        <div className="rounded-3xl border border-border bg-mint p-6 sm:p-8 lg:p-12">
          <span className="inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold text-primary">
            {content.eyebrow}
          </span>
          <h2 className="mt-4 max-w-3xl text-[26px] font-bold leading-tight text-ink lg:text-[36px]">
            {content.title}
          </h2>
          <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-muted-foreground lg:text-lg">
            {content.description}
          </p>

          {/* Bộ nút chọn cụm từ tương tác */}
          <div
            className="mt-6 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Chọn cụm từ tiếng Anh để xem cách nói thực tế"
          >
            {validExamples.map((example) => {
              const isSelected = example.id === selectedExample.id;
              return (
                <button
                  key={example.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedExampleId(example.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "inline-flex h-11 cursor-pointer items-center rounded-full border px-4 text-[15px] font-semibold transition-colors",
                    isSelected
                      ? "border-primary bg-primary text-white"
                      : "border-primary/40 bg-white text-ink hover:border-primary hover:text-primary",
                  )}
                >
                  {example.chipLabel}
                </button>
              );
            })}
          </div>

          {/* So sánh Sách giáo khoa vs Người bản xứ */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-muted-foreground">
                {content.textbookLabel}
              </p>
              <p className="mt-2 text-2xl font-bold text-muted-foreground sm:text-3xl">
                {selectedExample.textbookForm}
              </p>
            </div>

            <div className="rounded-2xl bg-ink p-6 text-white">
              <p className="text-xs font-bold tracking-wider text-[#F6B76B]">
                {content.nativeSpokenLabel}
              </p>
              <p className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {selectedExample.nativeSpokenForm}
              </p>
            </div>
          </div>

          <p
            aria-live="polite"
            className="mt-5 text-[15px] font-medium leading-relaxed text-ink lg:text-base"
          >
            {selectedExample.explanation}
          </p>
        </div>
      </Container>
    </section>
  );
}
