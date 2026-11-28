import type { StaticImageData } from "next/image";

export type BadgeVariant = "danger" | "primary" | "warning";

export interface CourseBadge {
  text: string;
  variant: BadgeVariant;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: StaticImageData | string;
  price: number;
  originalPrice?: number;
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

export interface CourseCategory {
  id: string;
  name: string;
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

/**
 * Format giá tiền sang đơn vị VNĐ (VD: 10.000đ)
 */
export function formatCurrencyVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
}
