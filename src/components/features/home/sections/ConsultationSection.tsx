import * as React from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";
import { SUPPORT_INFO } from "@/lib/constants/site-config";
import type { PublicSiteSettings } from "@/lib/api/site-settings";
import {
  ConsultationForm,
  type ConsultationFormProps,
} from "@/components/features/auth";
import {
  FINAL_CTA_CONTENT,
  type LandingContentConfig,
} from "../data/landing-content.data";

export interface ConsultationSectionProps {
  id?: string;
  className?: string;
  title?: string;
  description?: string;
  ctaContent?: LandingContentConfig["communityAndFinalCta"];
  formProps?: ConsultationFormProps;
  settings?: PublicSiteSettings;
}

export function ConsultationSection({
  id = "tu-van",
  className,
  title,
  description,
  ctaContent,
  formProps,
  settings,
}: ConsultationSectionProps) {
  const hotline = settings?.hotline || SUPPORT_INFO.hotline;
  const email = settings?.support_email || SUPPORT_INFO.email;
  const workingHours = settings?.working_hours || SUPPORT_INFO.workingHours;

  const resolvedTitle =
    title || ctaContent?.finalCtaTitle || FINAL_CTA_CONTENT.title;
  const resolvedDescription =
    description ||
    ctaContent?.finalCtaDescription ||
    FINAL_CTA_CONTENT.description;
  const resolvedQuote =
    ctaContent?.finalCtaQuoteText ?? FINAL_CTA_CONTENT.quoteText;
  const resolvedAuthor =
    ctaContent?.finalCtaAuthorName ?? FINAL_CTA_CONTENT.authorName;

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

          <div className="w-full rounded-2xl bg-white p-5 text-ink shadow-xl sm:p-7">
            <ConsultationForm source="Trang chủ" {...formProps} />
          </div>
        </div>
      </Container>
    </section>
  );
}
