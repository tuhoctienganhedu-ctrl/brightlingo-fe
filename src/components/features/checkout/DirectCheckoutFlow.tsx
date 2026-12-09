"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  QrCode,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { orderApi, type OrderStatusResponse } from "@/lib/api/order";
import { getAttributionData } from "@/lib/utils/attribution";
import {
  directCheckoutSchema,
  type DirectCheckoutFormData,
} from "@/lib/schemas/checkout.schema";
import {
  formatCurrencyVND,
  getProductDetailHref,
  normalizeProductType,
  type ProductType,
} from "@/components/features/home/data/courses.data";
import fallbackCourseImg from "@/assets/images/khoa-hoc-images-1.jpg";
import { CouponInput } from "@/components/features/course-detail/components/CouponInput";
import { BankTransferCard } from "@/components/features/course-detail/components/BankTransferCard";
import type {
  CourseDetail,
  CouponApplyResult,
  OrderCreationResult,
} from "@/components/features/course-detail/types";

type CheckoutStep = "INFO" | "PAYMENT" | "DONE";

const STEPS: readonly { id: CheckoutStep; label: string }[] = [
  { id: "INFO", label: "Thông tin" },
  { id: "PAYMENT", label: "Thanh toán" },
  { id: "DONE", label: "Hoàn tất" },
] as const;

interface ProductCopy {
  badgeLabel: string;
  infoHeading: string;
  emailLabel: string;
  emailHint: string;
  doneSentTitle: string;
  doneSentDesc: string;
  downloadCta: string;
  defaultTypeBadge: string;
}

export function getCheckoutProductCopy(productType: ProductType): ProductCopy {
  if (productType === "EBOOK") {
    return {
      badgeLabel: "Ebook",
      infoHeading: "Thông tin nhận Ebook",
      emailLabel: "Email nhận Ebook *",
      emailHint:
        "Link tải Ebook & quà tặng sẽ gửi tới email này – vui lòng kiểm tra đúng chính tả.",
      doneSentTitle: "Ebook & quà tặng đã được gửi tới:",
      doneSentDesc:
        "Hệ thống đã tự động gửi email kèm đường link tải trọn bộ Ebook và quà tặng trọn đời. Vui lòng kiểm tra Hộp thư đến (Inbox) hoặc mục Quảng cáo / Thư rác (Spam) — nếu thấy thư trong Spam, hãy bấm “Không phải thư rác” để mở khóa nút bấm hoặc dùng link dự phòng trong email.",
      downloadCta: "Bấm để tải Ebook & quà tặng trọn đời ngay",
      defaultTypeBadge: "Ebook PDF trọn đời",
    };
  }

  return {
    badgeLabel: "Khóa học",
    infoHeading: "Thông tin nhận khóa học",
    emailLabel: "Email nhận khóa học *",
    emailHint:
      "Link khóa học sẽ gửi tới email này – vui lòng kiểm tra đúng chính tả.",
    doneSentTitle: "Tài liệu khóa học đã được gửi tới:",
    doneSentDesc:
      "Hệ thống đã tự động gửi email kèm đường link truy cập khóa học và tài liệu trọn đời. Vui lòng kiểm tra Hộp thư đến (Inbox) hoặc mục Quảng cáo / Thư rác (Spam) — nếu thấy thư trong Spam, hãy bấm “Không phải thư rác” để mở khóa nút bấm hoặc dùng link dự phòng trong email.",
    downloadCta: "Bấm để tải tài liệu & bài học trọn đời ngay",
    defaultTypeBadge: "Khóa học trọn đời",
  };
}

export interface DirectCheckoutFlowProps {
  course: CourseDetail;
  /** "dialog" = bên trong CheckoutDialog popup, "page" = trang độc lập /checkout/[slug] */
  mode?: "dialog" | "page";
  onClose?: () => void;
  onStepChange?: (state: { step: CheckoutStep; orderId?: string }) => void;
}

/**
 * Lõi thanh toán 3 bước (Direct Checkout) dùng chung cho cả Popup và trang /checkout/[slug].
 * - Luôn đối chiếu đúng loại sản phẩm (EBOOK | COURSE) với Backend khi tạo đơn.
 * - Giá cuối cùng & trạng thái PAID luôn lấy từ Backend (BR-03, BR-07, BR-08).
 * - Không bao giờ hiển thị resourceLink trước khi Backend xác nhận PAID (BR-02, BR-05).
 */
export function DirectCheckoutFlow({
  course,
  mode = "page",
  onClose,
  onStepChange,
}: DirectCheckoutFlowProps) {
  const productType = normalizeProductType(course.productType);
  const copy = getCheckoutProductCopy(productType);
  const isEbook = productType === "EBOOK";
  const productBadgeLabel = isEbook ? "Ebook" : "Khóa học";

  const [step, setStep] = React.useState<CheckoutStep>("INFO");
  const [appliedCouponCode, setAppliedCouponCode] = React.useState("");
  const [couponFinalPrice, setCouponFinalPrice] = React.useState<number | null>(null);
  const finalPrice = appliedCouponCode && couponFinalPrice !== null ? couponFinalPrice : course.price;
  const [orderResult, setOrderResult] = React.useState<OrderCreationResult | null>(null);
  const [hasImageError, setHasImageError] = React.useState(false);
  const [paidResourceLink, setPaidResourceLink] = React.useState<string | undefined>(undefined);
  const [paidCommunityLink, setPaidCommunityLink] = React.useState<string | undefined>(undefined);
  const stepHeadingRef = React.useRef<HTMLHeadingElement | null>(null);
  const hasMountedRef = React.useRef(false);

  const imgSrc = hasImageError || !course.image ? fallbackCourseImg : course.image;

  React.useEffect(() => {
    onStepChange?.({ step, orderId: orderResult?.orderId });
  }, [step, orderResult?.orderId, onStepChange]);

  React.useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [step]);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<DirectCheckoutFormData>({
    resolver: zodResolver(directCheckoutSchema),
    defaultValues: { fullName: "", email: "", phone: "" },
  });

  const handleCouponApplied = (result: CouponApplyResult) => {
    setAppliedCouponCode(result.isApplied ? result.code : "");
    setCouponFinalPrice(result.isApplied ? result.finalPrice : null);
  };

  const onSubmit = async (data: DirectCheckoutFormData) => {
    try {
      const attribution = getAttributionData();
      const res = await orderApi.createOrder({
        ...attribution,
        courseId: course.id,
        courseSlug: course.slug,
        productType,
        customerName: data.fullName.trim(),
        customerEmail: data.email.trim(),
        customerPhone: data.phone?.trim() || undefined,
        couponCode: appliedCouponCode || undefined,
      });

      // Xác nhận chéo loại sản phẩm từ Backend trả về khớp đúng với màn hình đang thanh toán
      if (res.productType && normalizeProductType(res.productType) !== productType) {
        toast.error(
          "Dữ liệu sản phẩm vừa thay đổi. Vui lòng tải lại trang để đảm bảo mua đúng sản phẩm.",
        );
        return;
      }

      setOrderResult(res);
      setStep("PAYMENT");
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : "Không thể tạo đơn hàng, vui lòng thử lại sau.";
      toast.error(message);
    }
  };

  const handlePaymentSuccess = React.useCallback(
    (statusRes?: OrderStatusResponse) => {
      if (statusRes?.resourceLink) {
        setPaidResourceLink(statusRes.resourceLink);
      }
      if (statusRes?.communityLink) {
        setPaidCommunityLink(statusRes.communityLink);
      }
      setStep("DONE");
      if (typeof window !== "undefined") {
        const paidVal = orderResult?.amount ?? finalPrice;
        const txId =
          orderResult?.orderCode || orderResult?.orderId || String(Date.now());
        interface CustomAnalyticsWindow extends Window {
          gtag?: (
            event: string,
            action: string,
            params: Record<string, unknown>,
          ) => void;
          dataLayer?: Array<Record<string, unknown>>;
          fbq?: (
            action: string,
            event: string,
            params: Record<string, unknown>,
          ) => void;
        }
        const w = window as unknown as CustomAnalyticsWindow;
        if (typeof w.gtag === "function") {
          w.gtag("event", "purchase", {
            transaction_id: txId,
            value: paidVal,
            currency: "VND",
            items: [
              {
                item_id: course.id,
                item_name: course.title,
                item_category: productBadgeLabel,
                price: paidVal,
                quantity: 1,
              },
            ],
          });
        }
        if (Array.isArray(w.dataLayer)) {
          w.dataLayer.push({
            event: "purchase",
            ecommerce: {
              transaction_id: txId,
              value: paidVal,
              currency: "VND",
              items: [
                {
                  item_id: course.id,
                  item_name: course.title,
                  item_category: productBadgeLabel,
                  price: paidVal,
                  quantity: 1,
                },
              ],
            },
          });
        }
        if (typeof w.fbq === "function") {
          w.fbq("track", "Purchase", {
            value: paidVal,
            currency: "VND",
            content_ids: [course.id],
            content_type: "product",
          });
        }
      }
    },
    [orderResult, finalPrice, course.id, course.title, productBadgeLabel],
  );

  const activeIndex = STEPS.findIndex((s) => s.id === step);
  const displayTitle = course.title.split("–")[0]?.trim() || course.title;
  const displayAmount = orderResult?.amount ?? finalPrice;
  const isUnoptimizedImage =
    typeof imgSrc === "string" &&
    (imgSrc.includes("localhost") ||
      imgSrc.includes("127.0.0.1") ||
      imgSrc.startsWith("/uploads"));

  const renderStepHeading = (text: string, className: string) => {
    if (mode === "dialog") {
      return (
        <DialogTitle ref={stepHeadingRef} tabIndex={-1} className={className}>
          {text}
        </DialogTitle>
      );
    }
    return (
      <h1 ref={stepHeadingRef} tabIndex={-1} className={className}>
        {text}
      </h1>
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden bg-white",
        mode === "page"
          ? "rounded-3xl border border-border shadow-lg"
          : "max-h-[calc(100dvh-1rem)]",
      )}
    >
      {/* Thanh bước */}
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-7">
        <nav aria-label="Tiến trình thanh toán" className="flex-1">
          <ol className="flex items-center gap-2 sm:gap-3">
            {STEPS.map((s, index) => (
              <li
                key={s.id}
                aria-current={index === activeIndex ? "step" : undefined}
                className="flex items-center gap-2 sm:gap-3"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    index <= activeIndex
                      ? "bg-primary text-white"
                      : "bg-[#EEE9DF] text-muted-foreground",
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cn(
                    "text-[15px] font-semibold",
                    index === activeIndex
                      ? "text-ink"
                      : "hidden text-muted-foreground sm:inline",
                  )}
                >
                  {s.label}
                </span>
                {index < STEPS.length - 1 && (
                  <span className="hidden h-px w-10 bg-border sm:block" />
                )}
              </li>
            ))}
          </ol>
        </nav>

        {mode === "dialog" && onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border text-ink hover:bg-cream cursor-pointer"
          >
            <X className="size-5" />
          </button>
        ) : (
          <Link
            href={getProductDetailHref(course)}
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-border px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-cream"
          >
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">Xem chi tiết</span>
          </Link>
        )}
      </div>

      <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[300px_1fr]">
        {/* Tóm tắt sản phẩm (Ebook / Khóa học) */}
        <aside className="border-b border-border bg-cream p-5 md:border-b-0 md:border-r md:p-7">
          <div className="flex gap-4 md:block">
            <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl bg-mint md:w-full">
              <Image
                src={imgSrc}
                alt={course.title}
                fill
                unoptimized={isUnoptimizedImage}
                sizes="(min-width: 768px) 240px, 96px"
                className={isEbook ? "object-contain p-1.5" : "object-cover"}
                onError={() => setHasImageError(true)}
              />
            </div>
            <div className="md:mt-4">
              <span
                className={cn(
                  "inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold",
                  isEbook
                    ? "bg-[#FDF0E3] text-[#B4531A]"
                    : "bg-mint text-primary",
                )}
              >
                {copy.badgeLabel}
              </span>
              <p className="mt-1.5 text-base font-semibold leading-snug text-ink md:text-lg">
                {displayTitle}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {course.typeBadge || copy.defaultTypeBadge}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-dashed border-border pt-4 text-[15px]">
            {course.originalPrice > course.price && (
              <div className="flex justify-between text-muted-foreground">
                <span>Giá gốc</span>
                <span className="line-through">
                  {formatCurrencyVND(course.originalPrice)}
                </span>
              </div>
            )}
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-ink">Thanh toán</span>
              <span className="text-2xl font-bold text-price">
                {formatCurrencyVND(displayAmount)}
              </span>
            </div>
          </div>
        </aside>

        {/* Nội dung từng bước */}
        <div className="p-5 sm:p-7">
          {step === "INFO" && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-4"
            >
              {renderStepHeading(
                copy.infoHeading,
                "font-heading text-2xl font-bold text-ink focus:outline-none",
              )}

              <div>
                <label
                  htmlFor="checkout-fullName"
                  className="mb-1.5 block text-[15px] font-medium text-ink"
                >
                  Họ và tên *
                </label>
                <input
                  id="checkout-fullName"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  aria-invalid={errors.fullName ? "true" : undefined}
                  aria-describedby={
                    errors.fullName ? "checkout-fullName-error" : undefined
                  }
                  placeholder="Nguyễn Văn A"
                  className={cn(
                    "h-12 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20",
                    errors.fullName
                      ? "border-destructive"
                      : "border-input focus:border-primary",
                  )}
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p
                    id="checkout-fullName-error"
                    role="alert"
                    className="mt-1 text-sm text-destructive"
                  >
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="mb-1.5 block text-[15px] font-medium text-ink"
                >
                  {copy.emailLabel}
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={
                    errors.email ? "checkout-email-error" : "checkout-email-hint"
                  }
                  placeholder="email@example.com"
                  className={cn(
                    "h-12 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20",
                    errors.email
                      ? "border-destructive"
                      : "border-input focus:border-primary",
                  )}
                  {...register("email")}
                />
                {errors.email ? (
                  <p
                    id="checkout-email-error"
                    role="alert"
                    className="mt-1 text-sm text-destructive"
                  >
                    {errors.email.message}
                  </p>
                ) : (
                  <p
                    id="checkout-email-hint"
                    className="mt-1.5 flex items-start gap-1.5 text-sm text-primary"
                  >
                    <Info className="mt-0.5 size-4 shrink-0" />
                    {copy.emailHint}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="mb-1.5 block text-[15px] font-medium text-ink"
                >
                  Số điện thoại / Zalo{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (Để hỗ trợ nhanh khi cần)
                  </span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="done"
                  aria-invalid={errors.phone ? "true" : undefined}
                  aria-describedby={
                    errors.phone ? "checkout-phone-error" : undefined
                  }
                  placeholder="Ví dụ: 0912345678"
                  className={cn(
                    "h-12 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20",
                    errors.phone
                      ? "border-destructive"
                      : "border-input focus:border-primary",
                  )}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p
                    id="checkout-phone-error"
                    role="alert"
                    className="mt-1 text-sm text-destructive"
                  >
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <p className="mb-1.5 text-[15px] font-medium text-ink">
                  Mã giảm giá
                </p>
                <CouponInput
                  courseId={course.id}
                  originalPrice={course.price}
                  onCouponApplied={handleCouponApplied}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-base font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-70 cursor-pointer sm:text-lg"
              >
                {isSubmitting ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  <QrCode className="size-5" />
                )}
                {isSubmitting
                  ? "Đang tạo đơn hàng..."
                  : `Tạo mã QR thanh toán · ${formatCurrencyVND(finalPrice)}`}
              </button>
              <p className="text-center text-sm text-muted-foreground">
                Bấm nút là bạn đồng ý với{" "}
                <Link
                  href="/dieu-khoan-su-dung"
                  className="text-primary underline"
                >
                  Điều khoản
                </Link>{" "}
                và{" "}
                <Link
                  href="/chinh-sach-thanh-toan"
                  className="text-primary underline"
                >
                  Chính sách thanh toán
                </Link>
                .
              </p>
            </form>
          )}

          {step === "PAYMENT" && orderResult && (
            <div className="flex flex-col gap-4">
              {renderStepHeading(
                "Quét QR thanh toán",
                "font-heading text-2xl font-bold text-ink focus:outline-none",
              )}
              <BankTransferCard
                orderCode={orderResult.orderCode}
                amount={orderResult.amount}
                bankInfo={{
                  bankName:
                    orderResult.bankName ||
                    course.bankInfo?.bankName ||
                    "MBBANK",
                  accountName:
                    orderResult.accountName ||
                    course.bankInfo?.accountName ||
                    "HA VAN MANH",
                  accountNumber:
                    orderResult.accountNumber ||
                    course.bankInfo?.accountNumber ||
                    "0399046519",
                  orderCodePrefix: course.bankInfo?.orderCodePrefix || "EN",
                }}
                orderId={orderResult.orderId}
                qrCodeUrl={orderResult.qrCodeUrl}
                checkoutUrl={orderResult.checkoutUrl}
                onPaymentSuccess={handlePaymentSuccess}
                onChangeInfo={() => setStep("INFO")}
                onPaymentCancel={() => {
                  if (mode === "dialog" && onClose) {
                    onClose();
                  } else {
                    setStep("INFO");
                  }
                }}
              />
            </div>
          )}

          {step === "DONE" && (
            <div className="flex flex-col items-center gap-5 py-4 text-center sm:py-6">
              <div className="relative flex size-20 items-center justify-center rounded-full bg-mint">
                <CheckCircle2 className="size-12 text-primary" />
              </div>

              <div>
                {renderStepHeading(
                  "Thanh toán thành công!",
                  "font-heading text-2xl font-bold text-ink sm:text-3xl focus:outline-none",
                )}
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Đơn hàng{" "}
                  <span className="font-mono font-bold text-primary">
                    #{orderResult?.orderCode || "EN"}
                  </span>{" "}
                  ({copy.badgeLabel}) đã được kích hoạt tự động qua VietQR.
                </p>
              </div>

              <div className="w-full rounded-2xl border border-border bg-cream p-4 text-left sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-mint text-primary">
                    <Mail className="size-5" />
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-ink">
                      {copy.doneSentTitle}
                    </p>
                    <p className="font-mono font-bold text-primary">
                      {getValues("email")}
                    </p>
                    <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
                      {copy.doneSentDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* BẢO MẬT BR-02 & BR-05: Chỉ hiển thị link tải khi Backend trả về sau xác nhận PAID */}
              {Boolean(paidResourceLink) && (
                <a
                  href={paidResourceLink}
                  download
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-base font-bold text-white shadow-md transition-colors hover:bg-emerald-700 cursor-pointer"
                >
                  <Download className="size-5" />
                  {copy.downloadCta}
                </a>
              )}

              {/* Link cộng đồng học viên CHỈ mở khóa sau khi Backend xác nhận PAID */}
              {Boolean(paidCommunityLink) && (
                <div className="w-full rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-left sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                      <Users className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div>
                        <p className="font-semibold text-ink">
                          Tham gia Cộng đồng Tự học tiếng Anh
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          Quyền lợi dành riêng cho học viên đã thanh toán — cùng thực hành mỗi ngày với tác giả và các bạn học khác.
                        </p>
                      </div>
                      <a
                        href={paidCommunityLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-amber-700 cursor-pointer"
                      >
                        <Users className="size-4" />
                        Vào nhóm Cộng đồng ngay
                        <ExternalLink className="size-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href="https://mail.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 flex-1 items-center justify-center gap-2 rounded-lg bg-primary text-base font-semibold text-white transition-colors hover:bg-primary/90 cursor-pointer"
                >
                  <ExternalLink className="size-4" />
                  Mở hòm thư Gmail
                </a>
                {mode === "dialog" && onClose ? (
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex h-13 flex-1 items-center justify-center rounded-lg border border-border bg-white text-base font-semibold text-ink transition-colors hover:bg-cream cursor-pointer"
                  >
                    Đóng
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="flex h-13 flex-1 items-center justify-center rounded-lg border border-border bg-white text-base font-semibold text-ink transition-colors hover:bg-cream"
                  >
                    Về trang chủ
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
