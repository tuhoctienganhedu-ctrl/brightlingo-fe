"use client";

import * as React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { orderApi } from "@/lib/api/order";
import { DirectCheckoutFlow } from "@/components/features/checkout";
import type { CourseDetail } from "../types";

interface CheckoutDialogProps {
  course: CourseDetail;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Popup thanh toán 3 bước (Direct Checkout) giữ nguyên trên trang chi tiết /khoa-hoc/[slug].
 * Chia sẻ cùng 1 lõi DirectCheckoutFlow với trang /checkout/[slug] để đồng bộ 100% Ebook & Khóa học.
 */
export function CheckoutDialog({
  course,
  open,
  onOpenChange,
}: CheckoutDialogProps) {
  const stepStateRef = React.useRef<{
    step: "INFO" | "PAYMENT" | "DONE";
    orderId?: string;
  }>({ step: "INFO" });

  const handleStepChange = React.useCallback(
    (state: { step: "INFO" | "PAYMENT" | "DONE"; orderId?: string }) => {
      stepStateRef.current = state;
    },
    [],
  );

  const handleDialogOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (!nextOpen && stepStateRef.current.step === "PAYMENT") {
        if (typeof window !== "undefined") {
          const confirmed = window.confirm(
            "Đơn hàng của bạn đang chờ thanh toán. Nếu đóng bây giờ bạn sẽ mất mã QR hiện tại. Bạn có chắc chắn muốn đóng?",
          );
          if (!confirmed) return;
          if (stepStateRef.current.orderId) {
            orderApi.cancelOrder(
              stepStateRef.current.orderId,
              "Khách đóng cửa sổ thanh toán QR",
            );
          }
        }
      }
      onOpenChange(nextOpen);
    },
    [onOpenChange],
  );

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-1rem)] w-full max-w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden rounded-3xl bg-white p-0 sm:max-w-[840px]"
      >
        <DirectCheckoutFlow
          course={course}
          mode="dialog"
          onClose={() => handleDialogOpenChange(false)}
          onStepChange={handleStepChange}
        />
      </DialogContent>
    </Dialog>
  );
}
