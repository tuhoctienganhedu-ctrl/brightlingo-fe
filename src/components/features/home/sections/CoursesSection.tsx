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
  const activeProductType = selectedProductType ?? defaultProductType;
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

  // Lọc theo loại sản phẩm (Tất cả | Ebook | Khóa học) + danh mục, ưu tiên hiển thị Ebook trước
  const filteredItems = React.useMemo(() => {
    const filtered = coursesList.filter((item) => {
      const itemIsEbook = isEbookProduct(item);
      if (activeProductType === "EBOOK" && !itemIsEbook) return false;
      if (activeProductType === "COURSE" && itemIsEbook) return false;
      if (activeCategory !== "all" && item.categoryId !== activeCategory) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      const aRank = isEbookProduct(a) ? 0 : 1;
      const bRank = isEbookProduct(b) ? 0 : 1;
      return aRank - bRank;
    });
  }, [coursesList, activeProductType, activeCategory]);

  // Trang /ebook-khoa-hoc hiển thị toàn bộ; Trang chủ hiển thị tối đa 6 thẻ dạng lưới đồng đều
  const visibleItems = isAllPage ? filteredItems : filteredItems.slice(0, 6);
  const showViewAllButton = !isAllPage && filteredItems.length > 6;

  // Lọc danh mục theo loại sản phẩm đang chọn (EBOOK -> EBOOK + BOTH, COURSE -> COURSE + BOTH)
  const scopedCategories = React.useMemo(() => {
    const filtered = catList.filter((cat) => {
      if (cat.id === "all") return true;
      if (activeProductType === "ALL") return true;
      const scope = String(cat.product_scope || "BOTH").toUpperCase();
      return scope === "BOTH" || scope === activeProductType;
    });
    return filtered;
  }, [catList, activeProductType]);

  const realCategories = scopedCategories.filter((c) => c.id !== "all");

  const handleResetFilter = () => {
    setSelectedProductType("ALL");
    setActiveCategory("all");
    const el = document.getElementById("khoa-hoc-noi-bat");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getTabCount = (tabId: CatalogProductFilter) => {
    if (tabId === "EBOOK") return ebookCount;
    if (tabId === "COURSE") return courseCount;
    return coursesList.length;
  };

  const emptyMessage =
    coursesList.length === 0
      ? "Hiện chưa có Ebook hoặc khóa học nào. Vui lòng quay lại sau."
      : activeProductType === "EBOOK"
        ? "Chưa có Ebook nào phù hợp với bộ lọc hiện tại."
        : activeProductType === "COURSE"
          ? "Hiện đang tập trung mở bán Ebook — các khóa học video mới sẽ sớm ra mắt."
          : "Chưa có Ebook hoặc khóa học nào trong danh mục này.";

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
              Lọc nhanh giữa Ebook tài liệu số và Khóa học video hoàn chỉnh, học theo tốc độ của bạn.
            </p>
          </div>

          {/* Bộ lọc chính theo loại: Tất cả | Ebook | Khóa học */}
          <div
            role="group"
            aria-label="Lọc theo Ebook hoặc Khóa học"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-cream p-1.5 lg:self-auto"
          >
            {PRODUCT_TYPE_TABS.map((tab) => {
              const isActive = activeProductType === tab.id;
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
        </div>

        {/* Bộ lọc danh mục bổ sung (tự lọc theo loại Ebook / Khóa học đang chọn) */}
        {realCategories.length > 1 && (
          <div className="mt-4 -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {scopedCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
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
