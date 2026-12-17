"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  Course,
  formatCurrencyVND,
  getProductDetailHref,
  isEbookProduct,
  resolvePromoLabel,
} from "../data/courses.data";
import fallbackCourseImg from "@/assets/images/khoa-hoc-images-1.jpg";

export interface CourseCardProps {
  course: Course;
  categoryName?: string;
  className?: string;
}

export function CourseCard({
  course,
  categoryName,
  className,
}: CourseCardProps) {
  const href = getProductDetailHref(course);
  const isEbook = isEbookProduct(course);
  const typeLabel = isEbook ? "Ebook" : "Khóa học";
  const hasDiscount = Boolean(
    course.originalPrice && course.originalPrice > course.price,
  );
  const promoLabel = resolvePromoLabel(course.promoLabel);
  const [hasError, setHasError] = React.useState(false);
  const imgSrc = hasError || !course.image ? fallbackCourseImg : course.image;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-lg",
        className,
      )}
    >
      <Link
        href={href}
        className="relative aspect-[16/10] w-full overflow-hidden bg-mint"
      >
        <Image
          src={imgSrc}
          alt={course.title}
          fill
          unoptimized={
            typeof imgSrc === "string" &&
            (imgSrc.includes("localhost") ||
              imgSrc.includes("127.0.0.1") ||
              imgSrc.startsWith("/uploads"))
          }
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "transition-transform duration-500 group-hover:scale-105",
            isEbook ? "object-contain p-3" : "object-cover",
          )}
          onError={() => setHasError(true)}
        />
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow-xs",
            isEbook ? "bg-accent text-white" : "bg-primary text-white",
          )}
        >
          {typeLabel}
        </span>
        {course.meta && (
          <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-ink">
            {course.meta}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {categoryName && (
          <p className="text-sm font-semibold text-primary">{categoryName}</p>
        )}
        <h3 className="mt-1 line-clamp-2 text-xl font-semibold leading-snug text-ink">
          <Link href={href} className="hover:text-primary">
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">
          {course.description}
        </p>

        <div className="mt-auto pt-5">
          {hasDiscount ? (
            <div className="flex flex-col gap-0.5">
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-sm font-semibold text-ink">
                  {promoLabel}
                </span>
                <span className="text-2xl font-bold leading-tight text-price">
                  {formatCurrencyVND(course.price)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                (Giá gốc{" "}
                <span className="line-through">
                  {formatCurrencyVND(course.originalPrice!)}
                </span>
                )
              </p>
            </div>
          ) : (
            <p className="text-2xl font-bold leading-tight text-price">
              {formatCurrencyVND(course.price)}
            </p>
          )}
          <Link
            href={href}
            aria-label={`Xem chi tiết ${typeLabel.toLowerCase()} ${course.title}`}
            className="mt-4 flex h-12 items-center justify-center rounded-lg border-[1.5px] border-primary text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {isEbook ? "Xem chi tiết Ebook" : "Xem chi tiết khóa học"}
          </Link>
        </div>
      </div>
    </article>
  );
}
