import { httpClient } from "./http-client";
import { getApiBaseUrl } from "./config";
import { couponApi } from "./coupon";
import { getAttributionData } from "@/lib/utils/attribution";
import type { ProductType } from "@/components/features/home/data/courses.data";
import type {
  CouponApplyResult,
  OrderCreationResult,
} from "@/components/features/course-detail/types";

export interface CreateOrderPayload {
  courseId: string;
  courseSlug: string;
  productType: ProductType;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  couponCode?: string;
  ref?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  landingUrl?: string;
  referrerUrl?: string;
}

export class OrderStatusFetchError extends Error {
  status?: number;
  isNotFound: boolean;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "OrderStatusFetchError";
    this.status = status;
    this.isNotFound = status === 404;
  }
}

export interface OrderStatusResponse {
  orderId: string;
  orderCode: string;
  productType?: ProductType;
  productTitle?: string;
  status: "PENDING" | "PAID" | "CANCELLED" | "EXPIRED";
  amount: number;
  paidAt?: string;
  customerEmail?: string;
  customerName?: string;
  resourceLink?: string;
  communityLink?: string;
  supportPhone?: string;
  supportEmail?: string;
  zaloUrl?: string;
  message?: string;
}

/**
 * Service API Đơn hàng & Tích hợp Thanh toán VietQR BankNoti (NestJS Backend).
 * Tuân thủ nghiêm ngặt quy tắc BA MVP 1.0:
 * - FE không tự tính giá hay tự xác nhận Paid.
 * - FE gọi API đối soát qua polling.
 */
export const orderApi = {
  /**
   * Tạo đơn hàng mới ở trạng thái PENDING và lấy thông tin thanh toán VietQR
   */
  createOrder: async (payload: CreateOrderPayload): Promise<OrderCreationResult> => {
    // Tự động gắn dữ liệu Marketing Attribution (First-touch UTM & Ref theo BR-09)
    const attribution = getAttributionData();
    const finalPayload: CreateOrderPayload = {
      ...attribution,
      ...payload,
    };

    try {
      const backendUrl = getApiBaseUrl();
      const isLocalBuild =
        backendUrl?.includes("localhost:3000") && typeof window === "undefined";

      if (backendUrl && !isLocalBuild) {
        return await httpClient<OrderCreationResult>(`${backendUrl}/api/orders`, {
          method: "POST",
          body: JSON.stringify(finalPayload),
        });
      }
    } catch (error) {
      // Bảo mật & toàn vẹn dữ liệu: Không tự sinh đơn hàng giả trên client khi Backend từ chối (VD lệch loại Ebook/Khóa học hoặc sản phẩm ngừng bán)
      throw error;
    }

    throw new Error("Không thể kết nối máy chủ thanh toán. Vui lòng thử lại sau.");
  },

  /**
   * Polling kiểm tra trạng thái thanh toán từ Backend (sau khi BankNoti bắn webhook)
   */
  checkPaymentStatus: async (orderId: string): Promise<OrderStatusResponse> => {
    try {
      const backendUrl = getApiBaseUrl();
      if (backendUrl) {
        return await httpClient<OrderStatusResponse>(
          `${backendUrl}/api/orders/${orderId}/status`
        );
      }
    } catch (error) {
      console.warn("[orderApi.checkPaymentStatus] Backend error:", error);
    }

    // Mock response khi chưa có BE
    return {
      orderId,
      orderCode: "EL9591",
      status: "PENDING",
      amount: 399000,
      message: "Hệ thống đang chờ BankNoti xác nhận giao dịch ngân hàng...",
    };
  },

  /**
   * Kiểm tra trạng thái đơn hàng nghiêm ngặt (KHÔNG trả về dữ liệu mock giả khi lỗi mạng/cold-start).
   * Dùng cho trang chờ nhận tài liệu /tai-lieu/[orderId] để tự động retry khi Render đang thức dậy.
   */
  getOrderStatusStrict: async (
    orderId: string,
    signal?: AbortSignal
  ): Promise<OrderStatusResponse> => {
    const backendUrl = getApiBaseUrl();
    if (!backendUrl) {
      throw new OrderStatusFetchError("Chưa cấu hình địa chỉ máy chủ API.");
    }

    const response = await fetch(
      `${backendUrl}/api/orders/${encodeURIComponent(orderId)}/status`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        signal,
      }
    );

    if (!response.ok) {
      throw new OrderStatusFetchError(
        `HTTP Error: ${response.status} ${response.statusText}`,
        response.status
      );
    }

    return (await response.json()) as OrderStatusResponse;
  },

  /**
   * Áp dụng mã giảm giá Coupon từ Backend (Ủy quyền cho couponApi)
   */
  /**
   * Hủy đơn hàng khi khách bấm hủy trên cổng thanh toán hoặc giao diện (CMS nhận CANCELLED ngay)
   */
  cancelOrder: async (
    orderIdOrCode: string,
    reason = "Khách hủy thanh toán"
  ): Promise<{ success: boolean; message: string }> => {
    try {
      const backendUrl = getApiBaseUrl();
      if (backendUrl) {
        return await httpClient<{ success: boolean; message: string }>(
          `${backendUrl}/api/orders/${orderIdOrCode}/cancel`,
          {
            method: "POST",
            body: JSON.stringify({ reason }),
          }
        );
      }
    } catch (error) {
      console.warn("[orderApi.cancelOrder] Backend error:", error);
    }
    return { success: true, message: "Đã hủy đơn hàng" };
  },

  applyCoupon: async (
    code: string,
    courseId: string,
    originalPrice: number
  ): Promise<CouponApplyResult> => {
    return couponApi.apply({ code, courseId, originalPrice });
  },
};
