"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Home,
  Mail,
  Sparkles,
  Users,
} from "lucide-react";
import { Container } from "@/components/common";
import { SupportContactFooter } from "@/components/common/SupportContactLinks";
import { orderApi, type OrderStatusResponse } from "@/lib/api/order";
import { isEbookProduct } from "@/components/features/home/data/courses.data";
import { trackPurchaseEventOnce } from "@/lib/utils/analytics";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  // Ưu tiên orderId bí mật (do backend đính kèm vào returnUrl) để đối soát & mở khóa link tài liệu/cộng đồng an toàn
  const orderLookupKey =
    searchParams.get("orderId") ||
    searchParams.get("id") ||
    searchParams.get("orderCode") ||
    "";
  const displayOrderCode =
    searchParams.get("orderCode") ||
    searchParams.get("orderId") ||
    searchParams.get("id") ||
    "";
  const [orderData, setOrderData] = useState<OrderStatusResponse | null>(null);
  const [resolvedCode, setResolvedCode] = useState<string>("");
  const isLoading = Boolean(orderLookupKey) && resolvedCode !== orderLookupKey;

  useEffect(() => {
    if (!orderLookupKey) return;
    let cancelled = false;
    orderApi
      .checkPaymentStatus(orderLookupKey)
      .then((res) => {
        if (!cancelled) {
          setOrderData(res);
          setResolvedCode(orderLookupKey);
        }
      })
      .catch((err) => {
        console.warn("[CheckoutSuccess] Error checking order status:", err);
        if (!cancelled) {
          setResolvedCode(orderLookupKey);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [orderLookupKey]);

  const formattedOrderCode = orderData?.orderCode || displayOrderCode;

  // BR-13: Chỉ xác nhận thanh toán thành công khi Backend thực sự trả status === "PAID"
  const isVerifiedPaid = orderData?.status === "PAID";
  const isEbook = isEbookProduct(orderData);
  const productLabel = isEbook ? "Ebook" : "khóa học";

  useEffect(() => {
    if (!isVerifiedPaid || !orderData) return;
    const txId = orderData.orderCode || orderData.orderId || orderLookupKey;
    if (!txId) return;
    trackPurchaseEventOnce({
      transactionId: txId,
      value: orderData.amount ?? 0,
      itemId: orderData.orderId || txId,
      itemName: orderData.productTitle || (isEbook ? "Ebook EngNest" : "Khóa học EngNest"),
      itemCategory: isEbook ? "Ebook" : "Khóa học",
    });
  }, [isVerifiedPaid, orderData, orderLookupKey, isEbook]);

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
              {formattedOrderCode ? (
                <>
                  Đơn hàng{" "}
                  <span className="font-mono font-bold text-slate-900">
                    #{formattedOrderCode.startsWith("EN-") ? formattedOrderCode : `EN-${formattedOrderCode}`}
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
                  Vui lòng kiểm tra Hộp thư đến (Inbox) hoặc mục{" "}
                  <strong className="text-slate-900">Thư rác / Spam</strong>. Nếu
                  thấy email trong mục Spam, hãy bấm{" "}
                  <strong className="text-slate-900">“Không phải thư rác”</strong>{" "}
                  để mở khóa nút tải hoặc copy link dự phòng trong email dán vào
                  trình duyệt.
                </div>
              </div>
            )}

            {/* Direct Download Resource Link ONLY when Backend confirmed PAID */}
            {isVerifiedPaid && orderData?.resourceLink && (
              <div className="mb-4">
                <a
                  href={orderData.resourceLink}
                  download
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition shadow-md hover:shadow-lg"
                >
                  <Download className="size-5" />
                  {isEbook
                    ? "Bấm để tải Ebook & quà tặng ngay"
                    : "Bấm để tải tài liệu & bài học ngay"}
                </a>
              </div>
            )}

            {/* Community Group Link ONLY when Backend confirmed PAID */}
            {isVerifiedPaid && orderData?.communityLink && (
              <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-left">
                <div className="flex items-start gap-3.5">
                  <div className="size-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <strong className="text-slate-900 block mb-0.5">
                        Tham gia Cộng đồng Tự học tiếng Anh
                      </strong>
                      Quyền lợi dành riêng cho học viên đã hoàn tất thanh toán — kết nối và thực hành mỗi ngày cùng tác giả.
                    </div>
                    <a
                      href={orderData.communityLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition shadow-sm"
                    >
                      <Users className="size-4" />
                      Vào nhóm Cộng đồng ngay
                      <ExternalLink className="size-4" />
                    </a>
                  </div>
                </div>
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

            <SupportContactFooter
              phone={orderData?.supportPhone}
              email={orderData?.supportEmail}
            />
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
