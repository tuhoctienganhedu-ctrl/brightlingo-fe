import type { Metadata } from "next";
import { PaymentPolicyView } from "@/components/features/legal";

export const metadata: Metadata = {
  title: "Chính sách thanh toán & Đối soát tự động",
  description:
    "Quy định thanh toán một lần sở hữu trọn đời, chuyển khoản tự động qua VietQR và chính sách bảo vệ quyền lợi tài chính học viên tại EngNest.",
  alternates: {
    canonical: "/chinh-sach-thanh-toan",
  },
  openGraph: {
    title: "Chính sách thanh toán & Đối soát tự động | EngNest",
    description:
      "Quy định thanh toán một lần sở hữu trọn đời, chuyển khoản tự động qua VietQR và chính sách bảo vệ quyền lợi tài chính học viên tại EngNest.",
    url: "/chinh-sach-thanh-toan",
  },
};

export default function PaymentPolicyPage() {
  return <PaymentPolicyView />;
}
