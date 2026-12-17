"use client";

import * as React from "react";
import { ArrowRight, Check, Phone, QrCode } from "lucide-react";
import {
  formatCurrencyVND,
  isEbookProduct,
  resolvePromoLabel,
} from "@/components/features/home/data/courses.data";
import { SUPPORT_INFO } from "@/lib/constants/site-config";
import type { CourseDetail } from "../types";

const PURCHASE_PERKS = [
  "Mua một lần, học trọn đời",
  "Không cần tạo tài khoản",
  "Nhận link qua email sau 1–5 phút",
  "Xem trên điện thoại, máy tính",
] as const;

interface CoursePurchaseSectionProps {
  course: CourseDetail;
  onBuy: () => void;
  hotline?: string;
}

/**
 * Thẻ giá & nút "Mua khóa học": sidebar sticky trên desktop, thanh cố định dưới đáy trên mobile.
 */
export function CoursePurchaseSection({
  course,
  onBuy,
  hotline,
}: CoursePurchaseSectionProps) {
  const savings = course.originalPrice - course.price;
  const hasDiscount = savings > 0;
  const promoLabel = resolvePromoLabel(course.promoLabel);
  const isEbook = isEbookProduct(course);
  const buyButtonLabel = isEbook ? "Mua Ebook ngay" : "Mua khóa học";
  const resolvedHotline = (hotline || "").trim() || SUPPORT_INFO.hotline;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden flex-col gap-4 lg:sticky lg:top-24 lg:flex">
        <div className="rounded-2xl border border-border bg-white p-6 shadow-lg">
          {hasDiscount ? (
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-[15px] font-semibold text-ink">
                  {promoLabel}
                </span>
                <span className="text-[34px] font-bold leading-none text-price">
                  {formatCurrencyVND(course.price)}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  (Giá gốc{" "}
                  <span className="line-through">
                    {formatCurrencyVND(course.originalPrice)}
                  </span>
                  )
                </span>
                <span className="rounded-md bg-[#FCE9D8] px-2 py-0.5 text-xs font-semibold text-price">
                  Tiết kiệm {formatCurrencyVND(savings)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-[38px] font-bold leading-none text-price">
              {formatCurrencyVND(course.price)}
            </p>
          )}

          <ul className="mt-5 space-y-2.5">
            {PURCHASE_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-2 text-[15px] text-ink">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {perk}
              </li>
            ))}
          </ul>

          <button suppressHydrationWarning
            type="button"
            onClick={onBuy}
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-primary text-lg font-semibold text-white transition-colors hover:bg-primary/90 cursor-pointer"
          >
            {buyButtonLabel}
            <ArrowRight className="size-5" />
          </button>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <QrCode className="size-4 shrink-0" />
            Chuyển khoản qua mã QR ngân hàng
          </p>
        </div>

        <a
          href={`tel:${resolvedHotline.replace(/\s/g, "")}`}
          className="flex items-center gap-3 rounded-2xl bg-mint p-5 text-ink hover:bg-mint/80"
        >
          <Phone className="size-5 shrink-0 text-primary" />
          <span className="text-[15px]">
            Cần tư vấn trước khi mua?
            <br />
            <strong>{resolvedHotline}</strong>
          </span>
        </a>
      </aside>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white px-4 py-3 shadow-[0_-4px_16px_rgba(29,42,46,0.08)] lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            {hasDiscount ? (
              <>
                <p className="flex flex-wrap items-baseline gap-x-1 leading-tight">
                  <span className="text-xs font-semibold text-ink">
                    {promoLabel}
                  </span>
                  <span className="text-xl font-bold text-price">
                    {formatCurrencyVND(course.price)}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  (Giá gốc{" "}
                  <span className="line-through">
                    {formatCurrencyVND(course.originalPrice)}
                  </span>
                  )
                </p>
              </>
            ) : (
              <p className="text-2xl font-bold leading-none text-price">
                {formatCurrencyVND(course.price)}
              </p>
            )}
          </div>
          <button suppressHydrationWarning
            type="button"
            onClick={onBuy}
            className="flex h-12 shrink-0 items-center justify-center rounded-lg bg-primary px-5 text-base font-semibold text-white cursor-pointer sm:h-14 sm:px-6 sm:text-lg"
          >
            {buyButtonLabel}
          </button>
        </div>
      </div>
    </>
  );
}
