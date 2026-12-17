import type { StaticImageData } from "next/image";

export type BadgeVariant = "danger" | "primary" | "warning";
export type ProductType = "EBOOK" | "COURSE";

export function normalizeProductType(raw?: string | null): ProductType {
  return String(raw || "").trim().toUpperCase() === "EBOOK" ? "EBOOK" : "COURSE";
}

export function isEbookProduct(product?: { productType?: string | null } | null): boolean {
  return normalizeProductType(product?.productType) === "EBOOK";
}

export function getProductDetailHref(product: {
  slug: string;
  productType?: string | null;
}): string {
  return isEbookProduct(product)
    ? `/ebook/${product.slug}`
    : `/khoa-hoc/${product.slug}`;
}

export function stripBrandTitleSuffix(title: string, siteName = "EngNest"): string {
  const escaped = siteName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return title.replace(new RegExp(`\\s*[–—|-]\\s*${escaped}\\s*$`, "i"), "").trim();
}

export interface CourseBadge {
  text: string;
  variant: BadgeVariant;
}

export interface Course {
  id: string;
  slug: string;
  productType?: ProductType;
  title: string;
  description: string;
  image: StaticImageData | string;
  price: number;
  originalPrice?: number;
  /** Nhãn ưu đãi giá từ CMS (VD: "Ưu đãi ra mắt:"), fallback mặc định khi trống */
  promoLabel?: string;
  categoryId: string; // Khóa ngoại dùng để filter và map API sau này
  badge?: CourseBadge;
  /** Nhãn định dạng hiển thị trên ảnh bìa, VD: "42 video · PDF · Audio" */
  meta?: string;
  /** Các điểm nổi bật (chỉ hiển thị ở thẻ khóa học nổi bật) */
  highlights?: string[];
  /** Khóa nổi bật hiển thị lớn trên trang chủ (chọn trong CMS) */
  isFeatured?: boolean;
  /** Trạng thái khóa học: PUBLISHED | DRAFT | HIDDEN */
  status?: string;
}

export type CategoryProductScope = "EBOOK" | "COURSE" | "BOTH";

export interface CourseCategory {
  id: string;
  name: string;
  product_scope?: CategoryProductScope;
}

/**
 * Danh sách danh mục khóa học (Khớp 100% với PostgreSQL Backend)
 */
export const COURSE_CATEGORIES: readonly CourseCategory[] = [
  { id: "all", name: "Tất cả" },
  { id: "communication", name: "Giao tiếp thực tế" },
  { id: "business", name: "Tiếng Anh công sở" },
  { id: "exam-prep", name: "Luyện thi IELTS & TOEIC" },
  { id: "grammar-foundation", name: "Ngữ pháp & Nền tảng" },
] as const;

export const DEFAULT_PROMO_LABEL = "Ưu đãi ra mắt:";

/**
 * Chuẩn hóa nhãn ưu đãi giá hiển thị trước số tiền bán:
 * - Fallback về "Ưu đãi ra mắt:" khi null/rỗng
 * - Luôn có đúng 1 dấu ":" ở cuối để tránh lặp "::"
 */
export function resolvePromoLabel(raw?: string | null): string {
  const normalized = (raw || "").trim().replace(/:+$/, "").trim();
  return `${normalized || "Ưu đãi ra mắt"}:`;
}

/**
 * Format giá tiền sang đơn vị VNĐ (VD: 10.000đ)
 */
export function formatCurrencyVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
}
