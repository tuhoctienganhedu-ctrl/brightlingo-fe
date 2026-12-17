import type { StaticImageData } from "next/image";
import type { ProductType } from "@/components/features/home/data/courses.data";

export interface CourseBenefit {
  id: string;
  title: string;
  description: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration?: string;
  badgeText?: string;
  videoUrl?: string; // Dành cho video backend sau này
}

export interface CourseSection {
  id: string;
  title: string;
  lessonsCount?: number;
  lessons: CourseLesson[];
}

export interface CourseCurriculum {
  summary: string;
  totalDuration: string;
  sections: CourseSection[];
}

export interface CourseBankInfo {
  bankName: string;
  accountName: string;
  accountNumber: string;
  orderCodePrefix: string;
}

export interface CourseDetail {
  id: string;
  slug: string;
  productType?: ProductType;
  title: string;
  description?: string;
  categoryName: string;
  tagBadge: string;
  typeBadge: string;
  rating: number;
  reviewsCount: string;
  studentsCount: string;
  lastUpdated: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  promoLabel?: string;
  image: StaticImageData | string;
  videoDemoTitle: string;
  videoDemoDuration: string;
  videoDemoSubtitle: string;
  videoUrl?: string;
  benefits: CourseBenefit[];
  curriculum: CourseCurriculum;
  faqs?: Array<{ id?: string; question: string; answer: string }>;
  bankInfo?: CourseBankInfo;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  redirectToSlug?: string;
  status?: string;
  resourceLink?: string;
}

export interface CouponApplyResult {
  code: string;
  discountAmount: number;
  finalPrice: number;
  message: string;
  isApplied: boolean;
}

export interface OrderCreationResult {
  orderId: string;
  orderCode: string;
  productType?: ProductType;
  productTitle?: string;
  courseSlug?: string;
  amount: number;
  bankName: string;
  accountName: string;
  accountNumber: string;
  qrCodeUrl: string;
  checkoutUrl?: string;
  expiresInSeconds: number;
  createdAt: string;
}
