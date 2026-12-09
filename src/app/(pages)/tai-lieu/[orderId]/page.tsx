import * as React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/common";
import { ResourceDownloadClient } from "@/components/features/checkout";

interface ResourceDeliveryPageProps {
  params: Promise<{ orderId: string }>;
}

export const metadata: Metadata = {
  title: "Nhận tài liệu học tập",
  description:
    "Cổng xác thực đơn hàng và tải tài liệu học tập bảo mật của EngNest.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ResourceDeliveryContent({ params }: ResourceDeliveryPageProps) {
  const { orderId } = await params;
  const decodedOrderId = decodeURIComponent(orderId || "");
  return <ResourceDownloadClient orderId={decodedOrderId} />;
}

export default function ResourceDeliveryPage({
  params,
}: ResourceDeliveryPageProps) {
  return (
    <div className="w-full bg-[#F8FAFC]">
      <Container>
        <React.Suspense
          fallback={
            <div className="min-h-[72vh] flex items-center justify-center py-12 px-4">
              <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200/80 shadow-xl p-8 sm:p-10 text-center">
                <div className="mx-auto mb-5 size-16 rounded-full border-2 border-teal-600 border-t-transparent animate-spin" />
                <p className="text-sm text-slate-600">
                  Hệ thống đang chuẩn bị tài liệu của bạn...
                </p>
              </div>
            </div>
          }
        >
          <ResourceDeliveryContent params={params} />
        </React.Suspense>
      </Container>
    </div>
  );
}
