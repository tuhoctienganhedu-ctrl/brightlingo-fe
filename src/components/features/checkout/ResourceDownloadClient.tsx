"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Home,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  orderApi,
  OrderStatusFetchError,
  type OrderStatusResponse,
} from "@/lib/api/order";
import { isEbookProduct } from "@/components/features/home/data/courses.data";
import { SUPPORT_INFO } from "@/lib/constants/site-config";

export interface ResourceDownloadClientProps {
  orderId: string;
}

type DeliveryViewState =
  | "loading"
  | "ready"
  | "unpaid"
  | "not_found"
  | "error";

const MAX_WAKEUP_WAIT_MS = 75_000;
const SINGLE_REQUEST_TIMEOUT_MS = 15_000;
const RETRY_DELAY_MS = 3_500;

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

export function ResourceDownloadClient({
  orderId,
}: ResourceDownloadClientProps) {
  const cleanOrderId = orderId.trim();
  const [viewState, setViewState] = useState<DeliveryViewState>(() =>
    cleanOrderId ? "loading" : "not_found"
  );
  const [orderData, setOrderData] = useState<OrderStatusResponse | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [retrySeed, setRetrySeed] = useState<number>(0);
  const hasTriggeredAutoDownloadRef = useRef<boolean>(false);

  useEffect(() => {
    if (viewState !== "loading") return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [viewState]);

  useEffect(() => {
    if (!cleanOrderId) {
      return;
    }

    const flowController = new AbortController();
    const startedAt = Date.now();
    hasTriggeredAutoDownloadRef.current = false;

    const runLookupWithWakeupRetry = async () => {
      while (!flowController.signal.aborted) {
        const requestController = new AbortController();
        const onFlowAbort = () => requestController.abort();
        flowController.signal.addEventListener("abort", onFlowAbort, {
          once: true,
        });
        const timeoutId = setTimeout(
          () => requestController.abort(),
          SINGLE_REQUEST_TIMEOUT_MS
        );

        try {
          const data = await orderApi.getOrderStatusStrict(
            cleanOrderId,
            requestController.signal
          );
          clearTimeout(timeoutId);
          flowController.signal.removeEventListener("abort", onFlowAbort);

          if (flowController.signal.aborted) return;
          setOrderData(data);

          if (data.status === "PAID" && data.resourceLink) {
            setViewState("ready");
            if (!hasTriggeredAutoDownloadRef.current) {
              hasTriggeredAutoDownloadRef.current = true;
              // Tự động kích hoạt tải file xuống sau một nhịp ngắn để UI kịp hiển thị
              setTimeout(() => {
                if (!flowController.signal.aborted && data.resourceLink) {
                  window.location.assign(data.resourceLink);
                }
              }, 350);
            }
            return;
          }

          setViewState("unpaid");
          return;
        } catch (err: unknown) {
          clearTimeout(timeoutId);
          flowController.signal.removeEventListener("abort", onFlowAbort);

          if (flowController.signal.aborted) return;

          if (
            err instanceof OrderStatusFetchError &&
            (err.isNotFound || err.status === 400 || err.status === 403)
          ) {
            setViewState("not_found");
            return;
          }

          // Nếu hết thời gian chờ đánh thức Render -> hiển thị trạng thái lỗi kèm nút thử lại
          if (Date.now() - startedAt >= MAX_WAKEUP_WAIT_MS) {
            setViewState("error");
            return;
          }

          try {
            await sleep(RETRY_DELAY_MS, flowController.signal);
          } catch {
            return;
          }
        }
      }
    };

    void runLookupWithWakeupRetry();

    return () => {
      flowController.abort();
    };
  }, [cleanOrderId, retrySeed]);

  const handleRetry = () => {
    if (!cleanOrderId) {
      setViewState("not_found");
      return;
    }
    setViewState("loading");
    setElapsedSeconds(0);
    setRetrySeed((prev) => prev + 1);
  };

  const isEbook = isEbookProduct(orderData);
  const productLabel = isEbook ? "Ebook" : "tài liệu khóa học";
  const formattedOrderCode = orderData?.orderCode
    ? orderData.orderCode.startsWith("EN-")
      ? orderData.orderCode
      : `EN-${orderData.orderCode}`
    : "";

  return (
    <div className="min-h-[72vh] flex items-center justify-center py-12 sm:py-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-10 text-center">
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-xs font-bold tracking-wide mb-6">
          <ShieldCheck className="size-4 text-teal-600" />
          EngNest – Cổng nhận tài liệu bảo mật
        </div>

        {viewState === "loading" && (
          <div className="py-4 flex flex-col items-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-teal-50 border border-teal-100">
              <Loader2 className="size-10 text-teal-600 animate-spin" />
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-3">
              Hệ thống đang chuẩn bị tài liệu của bạn
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              {elapsedSeconds >= 6
                ? "Máy chủ đang khởi động lại sau thời gian nghỉ (có thể mất 20–45 giây). Bạn vui lòng giữ nguyên trang này, tài liệu sẽ tự động tải về ngay khi sẵn sàng."
                : "Đang xác thực đơn hàng và tạo đường dẫn tải xuống an toàn. Vui lòng đợi trong giây lát..."}
            </p>

            <div className="w-full max-w-xs h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
              <div className="h-full w-1/2 bg-teal-600 rounded-full animate-pulse" />
            </div>
            <p className="text-xs text-slate-400">
              Đã chờ {elapsedSeconds} giây
            </p>
          </div>
        )}

        {viewState === "ready" && orderData?.resourceLink && (
          <div>
            <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100">
              <CheckCircle2 className="size-11 text-emerald-600" />
            </div>

            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-3">
              Xác thực thành công
            </span>

            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
              Tài liệu của bạn đang được tải xuống
            </h1>

            <p className="text-sm sm:text-base text-slate-600 mb-6">
              {formattedOrderCode && (
                <>
                  Đơn hàng{" "}
                  <span className="font-mono font-bold text-slate-900">
                    #{formattedOrderCode}
                  </span>
                </>
              )}
              {orderData.productTitle && (
                <>
                  {" "}
                  – <strong>{orderData.productTitle}</strong>
                </>
              )}
              . Bạn có thể lưu về điện thoại hoặc máy tính để học trọn đời.
            </p>

            <a
              href={orderData.resourceLink}
              download
              className="w-full min-h-[48px] flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition shadow-md hover:shadow-lg mb-3"
            >
              <Download className="size-5 shrink-0" />
              {isEbook
                ? "Tải Ebook & quà tặng ngay"
                : `Tải ${productLabel} ngay`}
            </a>

            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Nếu trình duyệt chưa tự động tải sau vài giây (thường gặp trên
              iPhone hoặc ứng dụng Gmail/Zalo), vui lòng bấm nút xanh phía trên.
            </p>

            {orderData.communityLink && (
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
                      Kết nối và thực hành mỗi ngày cùng tác giả và các học viên
                      khác.
                    </div>
                    <a
                      href={orderData.communityLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition shadow-sm"
                    >
                      <Users className="size-4 shrink-0" />
                      Vào nhóm Cộng đồng
                      <ExternalLink className="size-4 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            <Link
              href="/"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition"
            >
              <Home className="size-4" />
              Về trang chủ EngNest
            </Link>
          </div>
        )}

        {viewState === "unpaid" && (
          <div>
            <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-amber-50 border border-amber-100">
              <Clock className="size-11 text-amber-600" />
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
              {orderData?.status === "PAID"
                ? "Tài liệu đang được cập nhật"
                : "Đơn hàng chưa hoàn tất thanh toán"}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
              {orderData?.status === "PAID"
                ? "Đơn hàng đã thanh toán thành công nhưng đường dẫn tài liệu đang được cập nhật. Vui lòng liên hệ hỗ trợ để nhận tài liệu ngay."
                : orderData?.message ||
                  "Hệ thống chưa ghi nhận hoàn tất thanh toán cho đơn hàng này. Nếu bạn vừa chuyển khoản, hãy đợi 1–2 phút rồi bấm kiểm tra lại."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition cursor-pointer"
              >
                <RefreshCw className="size-4" />
                Kiểm tra lại
              </button>
              <Link
                href="/"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition"
              >
                <Home className="size-4" />
                Về trang chủ
              </Link>
            </div>
          </div>
        )}

        {(viewState === "not_found" || viewState === "error") && (
          <div>
            <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-rose-50 border border-rose-100">
              <AlertCircle className="size-11 text-rose-600" />
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
              {viewState === "not_found"
                ? "Không tìm thấy đơn hàng"
                : "Chưa thể kết nối tới máy chủ"}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
              {viewState === "not_found"
                ? "Đường dẫn nhận tài liệu không hợp lệ hoặc đơn hàng không tồn tại. Vui lòng kiểm tra lại email xác nhận hoặc liên hệ đội ngũ hỗ trợ."
                : "Máy chủ phản hồi chậm hơn bình thường hoặc kết nối mạng đang chập chờn. Bạn vui lòng bấm thử lại ngay bên dưới."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              {viewState === "error" && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition cursor-pointer"
                >
                  <RefreshCw className="size-4" />
                  Thử lại ngay
                </button>
              )}
              <Link
                href="/"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition"
              >
                <Home className="size-4" />
                Về trang chủ
              </Link>
            </div>
          </div>
        )}

        <div className="mt-7 pt-5 border-t border-slate-100 text-xs text-slate-500">
          Cần hỗ trợ tải tài liệu? Hotline / Zalo:{" "}
          <strong className="text-slate-700">{SUPPORT_INFO.hotline}</strong>
        </div>
      </div>
    </div>
  );
}
