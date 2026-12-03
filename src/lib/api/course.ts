import { httpClient } from "./http-client";
import { getApiBaseUrl } from "./config";
import {
  COURSE_CATEGORIES,
  type Course,
  type CourseCategory,
} from "@/components/features/home/data/courses.data";
import type { CourseDetail } from "@/components/features/course-detail/types";

/**
 * Service API lấy dữ liệu khóa học và danh mục từ Backend API (NestJS).
 */

function sanitizeImageUrl<T>(url?: T): T {
  if (typeof url === "string") {
    if (url.startsWith("http://") && !url.includes("localhost") && !url.includes("127.0.0.1")) {
      return url.replace("http://", "https://") as unknown as T;
    }
  }
  return url as T;
}

export const courseApi = {
  /**
   * Lấy chi tiết một khóa học theo slug (VD: english-for-real-life).
   * Trả về null nếu không tìm thấy hoặc khóa học ở trạng thái DRAFT (nháp).
   */
  getBySlug: async (
    slug: string,
    options?: { cached?: boolean },
  ): Promise<CourseDetail | null> => {
    const backendUrl = getApiBaseUrl();
    const isLocalBuild =
      typeof window === "undefined" &&
      process.env.npm_lifecycle_event === "build" &&
      (backendUrl.includes("localhost") || backendUrl.includes("127.0.0.1"));

    if (backendUrl && !isLocalBuild) {
      try {
        const res = await httpClient<CourseDetail>(
          `${backendUrl}/api/courses/${encodeURIComponent(slug)}`,
          options?.cached ? {} : { cache: "no-store" },
        );
        if (res && res.slug) {
          // Task C3: Nếu khóa học ở trạng thái Nháp (DRAFT), chặn không hiển thị ra FE public
          if (res.status && res.status.toUpperCase() !== "PUBLISHED") {
            return null;
          }
          if (res.image) res.image = sanitizeImageUrl(res.image);
          return res;
        }
        return null;
      } catch (error) {
        console.warn(`[courseApi.getBySlug] Không tìm thấy hoặc lỗi kết nối khóa học ${slug}:`, error);
        // Task C3: Không trả về dữ liệu mock khi khóa học không tồn tại hoặc ở trạng thái Nháp
        return null;
      }
    }

    return null;
  },

  /**
   * Lấy danh sách tất cả các khóa học (Hỗ trợ lọc theo categoryId)
   */
  getAll: async (
    categoryId?: string,
    options?: { cached?: boolean },
  ): Promise<Course[]> => {
    const backendUrl = getApiBaseUrl();
    const isLocalBuild =
      typeof window === "undefined" &&
      process.env.npm_lifecycle_event === "build" &&
      (backendUrl.includes("localhost") || backendUrl.includes("127.0.0.1"));

    if (backendUrl && !isLocalBuild) {
      try {
        const query = categoryId && categoryId !== "all" ? `?categoryId=${encodeURIComponent(categoryId)}` : "";
        const data = await httpClient<Course[]>(
          `${backendUrl}/api/courses${query}`,
          options?.cached ? {} : { cache: "no-store" },
        );
        if (data && Array.isArray(data)) {
          return data
            .filter((item) => !item.status || item.status.toUpperCase() === "PUBLISHED")
            .map((item) => ({ ...item, image: sanitizeImageUrl(item.image) }));
        }
      } catch (error) {
        console.warn(`[courseApi.getAll] Không kết nối được backend:`, error);
      }
    }

    // Không có dữ liệu thật thì trả về danh sách rỗng (không hiển thị khóa học mẫu)
    return [];
  },

  /**
   * Lấy danh sách tất cả danh mục (Categories)
   */
  getCategories: async (
    options?: { cached?: boolean },
  ): Promise<CourseCategory[]> => {
    const backendUrl = getApiBaseUrl();
    const isLocalBuild =
      typeof window === "undefined" &&
      process.env.npm_lifecycle_event === "build" &&
      (backendUrl.includes("localhost") || backendUrl.includes("127.0.0.1"));

    if (backendUrl && !isLocalBuild) {
      try {
        const data = await httpClient<CourseCategory[]>(
          `${backendUrl}/api/categories`,
          options?.cached ? {} : { cache: "no-store" },
        );
        if (data && Array.isArray(data) && data.length > 0) {
          return [{ id: "all", name: "Tất cả" }, ...data];
        }
      } catch (error) {
        console.warn(`[courseApi.getCategories] Không kết nối được backend, dùng danh mục dự phòng:`, error);
      }
    }

    return COURSE_CATEGORIES as CourseCategory[];
  },

  /**
   * Lấy đúng danh sách danh mục thật đang hiển thị trong DB (không dùng danh mục dự phòng hardcode).
   */
  getRealCategories: async (
    options?: { cached?: boolean },
  ): Promise<CourseCategory[]> => {
    const backendUrl = getApiBaseUrl();
    if (!backendUrl) return [];

    try {
      const data = await httpClient<CourseCategory[]>(
        `${backendUrl}/api/categories`,
        options?.cached ? {} : { cache: "no-store" },
      );
      if (Array.isArray(data)) {
        return data.filter((item) => Boolean(item?.name?.trim()));
      }
    } catch {
      // Trả về rỗng nếu chưa có dữ liệu hoặc lỗi mạng
    }
    return [];
  },

  /**
   * Gửi thống kê lượt xem trang thực tế
   */
  trackView: async (slug: string): Promise<void> => {
    const backendUrl = getApiBaseUrl();
    if (!backendUrl) return;
    try {
      await fetch(`${backendUrl}/api/courses/${encodeURIComponent(slug)}/view`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      // Bỏ qua lỗi nền thống kê
    }
  },
};
