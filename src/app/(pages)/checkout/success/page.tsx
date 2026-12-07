"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Home,
  Mail,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/common";
import { orderApi, type OrderStatusResponse } from "@/lib/api/order";
import { isEbookProduct } from "@/components/features/home/data/courses.data";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const orderCode =
    searchParams.get("orderCode") ||
    searchParams.get("orderId") ||
    searchParams.get("id") ||
    "";
  const [orderData, setOrderData] = useState<OrderStatusResponse | null>(null);
  const [resolvedCode, setResolvedCode] = useState<string>("");
  const isLoading = Boolean(orderCode) && resolvedCode !== orderCode;

  useEffect(() => {
    if (!orderCode) return;
    let cancelled = false;
    orderApi
      .checkPaymentStatus(orderCode)
      .then((res) => {
        if (!cancelled) {
          setOrderData(res);
          setResolvedCode(orderCode);
        }
      })
      .catch((err) => {
        console.warn("[CheckoutSuccess] Error checking order status:", err);
        if (!cancelled) {
          setResolvedCode(orderCode);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [orderCode]);

  // BR-13: Chỉ xác nhận thanh toán thành công khi Backend thực sự trả status === "PAID"
  const isVerifiedPaid = orderData?.status === "PAID";
  const isEbook = isEbookProduct(orderData);
  const productLabel = isEbook ? "Ebook" : "khóa học";

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-xl p-8 sm:p-10 text-center">
        {isLoading ? (
          <div className="py-12 flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent" />
            <p className="text-sm text-slate-600">
              Đang đối soát trạng thái thanh toán từ hệ thống...
            </p>
          </div>
        ) : (
          <>
            {/* Status Icon */}
            <div
              className={
                isVerifiedPaid
                  ? "mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100"
                  : "mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-amber-50 border border-amber-100"
              }
            >
              {isVerifiedPaid ? (
                <CheckCircle2 className="size-12 text-emerald-600" />
              ) : (
                <Clock className="size-12 text-amber-600" />
              )}
            </div>

            {/* Status Badge */}
            <span
              className={
                isVerifiedPaid
                  ? "inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 uppercase tracking-wider mb-3"
                  : "inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 uppercase tracking-wider mb-3"
              }
            >
              {isVerifiedPaid
                ? "Thanh toán thành công"
                : "Đang chờ xác nhận thanh toán"}
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {isVerifiedPaid
                ? `Cảm ơn bạn đã đặt mua ${productLabel}!`
                : "Hệ thống đang kiểm tra giao dịch"}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 mb-6">
              {orderCode ? (
                <>
                  Đơn hàng{" "}
                  <span className="font-mono font-bold text-slate-900">
                    #{orderCode.startsWith("EN-") ? orderCode : `EN-${orderCode}`}
                  </span>{" "}
                  {orderData?.productTitle && (
                    <>
                      (<strong>{orderData.productTitle}</strong>){" "}
                    </>
                  )}
                  {isVerifiedPaid
                    ? `đã được thanh toán thành công và kích hoạt tự động.`
                    : orderData?.message ||
                      "chưa được ngân hàng xác nhận hoàn tất. Vui lòng đợi 1–3 phút rồi tải lại trang."}
                </>
              ) : (
                "Không tìm thấy mã đơn hàng để đối soát. Vui lòng kiểm tra email hoặc liên hệ hỗ trợ."
              )}
            </p>

            {/* Email Instruction Box */}
            {isVerifiedPaid && (
              <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-5 mb-6 text-left flex items-start gap-3.5">
                <div className="size-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="size-5" />
                </div>
                <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong className="text-slate-900 block mb-1">
                    {isEbook
                      ? "Link tải Ebook & quà tặng đã gửi qua Email"
                      : "Thông tin kích hoạt khóa học đã gửi qua Email"}
                  </strong>
                  {orderData?.customerEmail && (
                    <p className="font-mono font-semibold text-primary mb-1">
                      Gửi tới: {orderData.customerEmail}
                    </p>
                  )}
                  Vui lòng kiểm tra hộp thư đến (Inbox) hoặc mục Thư rác / Spam để
                  nhận quyền truy cập trọn đời.
                </div>
              </div>
            )}

            {/* Direct Download Resource Link ONLY when Backend confirmed PAID */}
            {isVerifiedPaid && orderData?.resourceLink && (
              <div className="mb-6">
                <a
                  href={orderData.resourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition shadow-md hover:shadow-lg"
                >
                  <Download className="size-5" />
                  {isEbook
                    ? "Bấm để tải Ebook & quà tặng ngay"
                    : "Bấm để tải tài liệu & bài học ngay"}
                </a>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition shadow-sm"
              >
                <Home className="size-4" />
                Về trang chủ
              </Link>
              <Link
                href="/ebook-khoa-hoc"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition"
              >
                <Sparkles className="size-4" />
                Xem Ebook &amp; Khóa học
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="w-full bg-[#F8FAFC]">
      <Container>
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
            </div>
          }
        >
          <CheckoutSuccessContent />
        </Suspense>
      </Container>
    </div>
  );
}
