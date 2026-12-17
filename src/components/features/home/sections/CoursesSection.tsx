"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";
import { courseApi } from "@/lib/api/course";
import { CourseCard } from "../components/CourseCard";
import {
  COURSE_CATEGORIES,
  isEbookProduct,
  type Course,
  type CourseCategory,
} from "../data/courses.data";
import type { CatalogProductFilter } from "../data/landing-content.data";

export interface CoursesSectionProps {
  /**
   * Cho phép truyền data từ Server Component hoặc API.
   * Nếu không truyền, mặc định là danh sách rỗng và tự động đồng bộ từ API Backend.
   */
  initialCourses?: Course[];
  categories?: CourseCategory[];
  /** Bộ lọc mặc định đồng bộ từ CMS (Tất cả | Ebook | Khóa học) */
  defaultProductType?: CatalogProductFilter;
  className?: string;
  isAllPage?: boolean;
  /** Render tiêu đề H1 duy nhất khi dùng làm trang danh sách /ebook-khoa-hoc */
  usePageHeading?: boolean;
}

const PRODUCT_TYPE_TABS: readonly {
  id: CatalogProductFilter;
  label: string;
}[] = [
  { id: "ALL", label: "Tất cả" },
  { id: "EBOOK", label: "Ebook" },
  { id: "COURSE", label: "Khóa học" },
] as const;

export function CoursesSection({
  initialCourses = [],
  categories = COURSE_CATEGORIES as CourseCategory[],
  defaultProductType = "EBOOK",
  className,
  isAllPage: isAllPageProp,
  usePageHeading = false,
}: CoursesSectionProps) {
  const pathname = usePathname();
  const isAllPage =
    isAllPageProp ??
    (pathname === "/ebook-khoa-hoc" ||
      pathname === "/khoa-hoc" ||
      pathname?.startsWith("/khoa-hoc"));

  const [coursesList, setCoursesList] = React.useState<Course[]>(initialCourses);
  const [catList, setCatList] = React.useState<CourseCategory[]>(categories);
  const [selectedProductType, setSelectedProductType] =
    React.useState<CatalogProductFilter | null>(null);
  const [activeCategory, setActiveCategory] = React.useState<string>("all");

  // Đồng bộ dữ liệu mới nhất ngầm từ Backend API
  React.useEffect(() => {
    courseApi.getAll(undefined, { cached: false }).then((data) => {
      if (Array.isArray(data)) {
        setCoursesList(data);
      }
    });
    courseApi.getCategories({ cached: false }).then((cats) => {
      if (cats && cats.length > 0) {
        setCatList(cats);
      }
    });
  }, []);

  const categoryNameById = React.useMemo(
    () => new Map(catList.map((cat) => [cat.id, cat.name])),
    [catList],
  );

  const ebookCount = React.useMemo(
    () => coursesList.filter((item) => isEbookProduct(item)).length,
    [coursesList],
  );
  const courseCount = coursesList.length - ebookCount;

  // Xác định động các loại sản phẩm thực sự đang có hàng (count > 0)
  const availableProductTypes = React.useMemo<
    readonly ("EBOOK" | "COURSE")[]
  >(() => {
    const types: ("EBOOK" | "COURSE")[] = [];
    if (ebookCount > 0) types.push("EBOOK");
    if (courseCount > 0) types.push("COURSE");
    return types;
  }, [ebookCount, courseCount]);

  // Ẩn hoàn toàn thanh lọc loại sản phẩm nếu chỉ có <= 1 loại sản phẩm
  const showProductTypeFilter = availableProductTypes.length > 1;

  const getTabCount = React.useCallback(
    (tabId: CatalogProductFilter) => {
      if (tabId === "EBOOK") return ebookCount;
      if (tabId === "COURSE") return courseCount;
      return coursesList.length;
    },
    [ebookCount, courseCount, coursesList.length],
  );

  const visibleProductTabs = React.useMemo(() => {
    if (!showProductTypeFilter) return [];
    return PRODUCT_TYPE_TABS.filter((tab) => getTabCount(tab.id) > 0);
  }, [showProductTypeFilter, getTabCount]);

  // Luôn đảm bảo effectiveProductType khớp với loại sản phẩm đang có hàng (không bị trống vì defaultProductType cũ)
  const effectiveProductType: CatalogProductFilter = React.useMemo(() => {
    if (availableProductTypes.length === 0) return "ALL";
    if (availableProductTypes.length === 1) return availableProductTypes[0];
    const candidate = selectedProductType ?? defaultProductType;
    if (candidate === "ALL") return "ALL";
    return availableProductTypes.includes(candidate) ? candidate : "ALL";
  }, [availableProductTypes, selectedProductType, defaultProductType]);

  // Sản phẩm đã lọc theo loại hiện hành (dùng để đếm danh mục thực sự có sản phẩm)
  const itemsByProductType = React.useMemo(() => {
    return coursesList.filter((item) => {
      const itemIsEbook = isEbookProduct(item);
      if (effectiveProductType === "EBOOK" && !itemIsEbook) return false;
      if (effectiveProductType === "COURSE" && itemIsEbook) return false;
      return true;
    });
  }, [coursesList, effectiveProductType]);

  // Danh mục phụ chỉ giữ các danh mục có count > 0 trong loại sản phẩm hiện tại
  const populatedCategories = React.useMemo(() => {
    const countByCat = new Map<string, number>();
    for (const item of itemsByProductType) {
      if (!item.categoryId) continue;
      countByCat.set(item.categoryId, (countByCat.get(item.categoryId) ?? 0) + 1);
    }

    return catList.filter((cat) => {
      if (cat.id === "all") return false;
      if (effectiveProductType !== "ALL") {
        const scope = String(cat.product_scope || "BOTH").toUpperCase();
        if (scope !== "BOTH" && scope !== effectiveProductType) return false;
      }
      return (countByCat.get(cat.id) ?? 0) > 0;
    });
  }, [catList, itemsByProductType, effectiveProductType]);

  const showCategoryFilter = populatedCategories.length >= 2;

  // Tự động fallback về "all" nếu danh mục đang chọn không còn sản phẩm
  const effectiveCategory = React.useMemo(() => {
    if (activeCategory === "all") return "all";
    return populatedCategories.some((cat) => cat.id === activeCategory)
      ? activeCategory
      : "all";
  }, [activeCategory, populatedCategories]);

  // Lọc theo loại sản phẩm + danh mục, ưu tiên hiển thị Ebook trước
  const filteredItems = React.useMemo(() => {
    const filtered = itemsByProductType.filter((item) => {
      if (effectiveCategory !== "all" && item.categoryId !== effectiveCategory) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      const aRank = isEbookProduct(a) ? 0 : 1;
      const bRank = isEbookProduct(b) ? 0 : 1;
      return aRank - bRank;
    });
  }, [itemsByProductType, effectiveCategory]);

  // Trang /ebook-khoa-hoc hiển thị toàn bộ; Trang chủ hiển thị tối đa 6 thẻ dạng lưới đồng đều
  const visibleItems = isAllPage ? filteredItems : filteredItems.slice(0, 6);
  const showViewAllButton = !isAllPage && filteredItems.length > 6;

  const handleResetFilter = () => {
    setSelectedProductType("ALL");
    setActiveCategory("all");
    const el = document.getElementById("khoa-hoc-noi-bat");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const sectionSubtitle =
    availableProductTypes.length > 1
      ? "Lọc nhanh giữa Ebook tài liệu số và Khóa học video hoàn chỉnh, học theo tốc độ của bạn."
      : availableProductTypes.length === 1 && availableProductTypes[0] === "EBOOK"
        ? "Ebook tài liệu số trọn đời kèm quà tặng thực hành, nhận ngay qua email sau khi thanh toán."
        : availableProductTypes.length === 1 && availableProductTypes[0] === "COURSE"
          ? "Khóa học tiếng Anh thực chiến theo lộ trình, học trọn đời theo tốc độ của bạn."
          : "Danh sách Ebook và khóa học đang được cập nhật, vui lòng quay lại sau.";

  const emptyMessage =
    coursesList.length === 0
      ? "Hiện chưa có Ebook hoặc khóa học nào. Vui lòng quay lại sau."
      : "Chưa có Ebook hoặc khóa học nào phù hợp với lựa chọn hiện tại.";

  return (
    <section
      id="khoa-hoc-noi-bat"
      className={cn(
        "w-full scroll-mt-20 bg-white py-12 sm:py-16 lg:py-20",
        className,
      )}
    >
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {usePageHeading ? (
              <h1 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Tất cả Ebook &amp; Khóa học
              </h1>
            ) : (
              <h2 className="text-[28px] font-bold leading-tight text-ink lg:text-[38px]">
                {isAllPage
                  ? "Tất cả Ebook & Khóa học"
                  : "Chọn Ebook & Khóa học phù hợp với bạn"}
              </h2>
            )}
            <p className="mt-2 text-[17px] text-muted-foreground lg:text-lg">
              {sectionSubtitle}
            </p>
          </div>

          {/* Bộ lọc chính theo loại: tự động ẩn nếu chỉ có <= 1 loại sản phẩm */}
          {showProductTypeFilter && (
            <div
              role="group"
              aria-label="Lọc theo Ebook hoặc Khóa học"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-cream p-1.5 lg:self-auto"
            >
              {visibleProductTabs.map((tab) => {
                const isActive = effectiveProductType === tab.id;
                return (
                  <button
                    suppressHydrationWarning
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSelectedProductType(tab.id);
                      setActiveCategory("all");
                    }}
                    aria-pressed={isActive}
                    className={cn(
                      "inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-colors cursor-pointer",
                      isActive
                        ? "bg-primary text-white shadow-xs"
                        : "bg-transparent text-ink hover:text-primary",
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-bold",
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white text-muted-foreground",
                      )}
                    >
                      {getTabCount(tab.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Bộ lọc danh mục bổ sung (chỉ hiện khi có >= 2 danh mục có sản phẩm) */}
        {showCategoryFilter && (
          <div className="mt-4 -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ id: "all", name: "Tất cả" }, ...populatedCategories].map((cat) => {
              const isActive = effectiveCategory === cat.id;
              return (
                <button
                  suppressHydrationWarning
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer",
                    isActive
                      ? "border-primary bg-mint text-primary font-semibold"
                      : "border-border bg-white text-muted-foreground hover:border-primary hover:text-primary",
                  )}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        )}

        {visibleItems.length > 0 ? (
          <div className="mt-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  categoryName={categoryNameById.get(course.categoryId)}
                />
              ))}
            </div>

            {showViewAllButton && (
              <div className="mt-4 flex justify-center">
                <Link
                  href="/ebook-khoa-hoc"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 cursor-pointer"
                >
                  Xem tất cả {filteredItems.length} Ebook &amp; Khóa học →
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-cream py-14 px-4 text-center">
            <p className="text-base text-muted-foreground">{emptyMessage}</p>
            {coursesList.length > 0 && (
              <button
                suppressHydrationWarning
                type="button"
                onClick={handleResetFilter}
                className="mt-4 min-h-11 rounded-xl bg-primary px-6 py-2.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 cursor-pointer"
              >
                Xem tất cả Ebook &amp; Khóa học
              </button>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
