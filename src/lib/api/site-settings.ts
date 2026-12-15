import { SITE_SETTINGS, SUPPORT_INFO } from "@/lib/constants/site-config";
import {
  DEFAULT_LANDING_CONTENT,
  mergeLandingContent,
  type LandingContentConfig,
  type PartialLandingContentConfig,
} from "@/components/features/home/data/landing-content.data";
import { getApiBaseUrl } from "./config";

export interface HomepageSectionConfig {
  id: string;
  order: number;
  name: string;
  description: string;
  enabled: boolean;
  phase2?: boolean;
}

export type BannerPosition =
  | "home_hero"
  | "announcement_bar"
  | "home_after_courses"
  | "home_community"
  | "course_detail_bottom";

export type BannerStatus = "active" | "scheduled" | "inactive";

export interface BannerItemConfig {
  id: string;
  name: string;
  dimensions: string;
  position: BannerPosition;
  positionLabel: string;
  priority: number;
  startDate: string;
  endDate: string;
  status: BannerStatus;
  desktopImage: string;
  mobileImage: string;
  altText: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  ctaText: string;
  ctaLink: string;
  openInNewTab: boolean;
}

export interface Redirect301Item {
  id: string;
  from: string;
  to: string;
  note: string;
}

export interface PublicSiteSettings {
  site_name: string;
  hotline: string;
  support_email: string;
  working_hours: string;
  faqs_list: Array<{ question: string; answer: string }>;
  zalo_url: string;
  fanpage_url: string;
  community_group_url: string;
  community_group_name: string;
  community_members: string;
  youtube_tiktok_url: string;
  company_name: string;
  tax_id: string;
  company_address: string;
  homepage_sections: HomepageSectionConfig[];
  banners: BannerItemConfig[];
  active_banners: Record<string, BannerItemConfig | null>;
  landing_content: LandingContentConfig;
  meta_title: string;
  meta_description: string;
  og_image: string;
  favicon: string;
  google_site_verification: string;
  google_analytics_id: string;
  gtm_id: string;
  facebook_pixel_id: string;
  send_purchase_event: boolean;
  robots_txt: string;
  noindex: boolean;
  primary_domain: string;
  www_redirect: "non-www" | "www";
  redirects_301: Redirect301Item[];
  schema_organization: boolean;
  schema_course: boolean;
  schema_faq: boolean;
  schema_breadcrumb: boolean;
  schema_article: boolean;
}

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSectionConfig[] = [
  {
    id: "announcement",
    order: 1,
    name: "Thanh thông báo",
    description: "Dải chữ trên cùng – khuyến mãi, tin mới",
    enabled: true,
  },
  {
    id: "hero",
    order: 2,
    name: "Banner chính (Hero)",
    description: "Ảnh bìa Ebook + tiêu đề + nút CTA + quà tặng",
    enabled: true,
  },
  {
    id: "pain_causes",
    order: 3,
    name: "Nỗi đau & 3 nguyên nhân",
    description: "6 nỗi đau người học, 3 nguyên nhân gốc rễ & trích dẫn",
    enabled: true,
  },
  {
    id: "connected_speech",
    order: 4,
    name: "Demo tiếng Anh thật",
    description: "Tương tác so sánh sách giáo khoa và người bản xứ nói",
    enabled: true,
  },
  {
    id: "author_feedback",
    order: 5,
    name: "Tác giả & Phản hồi người đọc",
    description: "Câu chuyện Trịnh Nhung & ảnh chụp tin nhắn học viên",
    enabled: true,
  },
  {
    id: "roadmap_audience",
    order: 6,
    name: "Lộ trình, Một ngày & Đối tượng",
    description: "Lộ trình 3 giai đoạn, đường cong học tập, Sáng/Chiều/Tối",
    enabled: true,
  },
  {
    id: "book_content_gifts",
    order: 7,
    name: "12 chương, Đọc thử & Quà tặng",
    description: "Mục lục 12 chương, đọc thử Chương 1, 2 quà tặng & trọn bộ",
    enabled: true,
  },
  {
    id: "courses",
    order: 8,
    name: "Danh sách Ebook & Khóa học",
    description: "Hiển thị danh sách có bộ lọc Ebook / Khóa học từ menu Ebook & Khóa học",
    enabled: true,
  },
  {
    id: "how_to_buy",
    order: 9,
    name: "Mua Ebook & Khóa học 3 bước",
    description: "Hướng dẫn thanh toán VietQR tự động",
    enabled: true,
  },
  {
    id: "community",
    order: 10,
    name: "Cộng đồng cùng học",
    description: "Ảnh, link nhóm Facebook, số thành viên",
    enabled: true,
  },
  {
    id: "blog",
    order: 11,
    name: "Góc chia sẻ (Bài viết)",
    description: "Mở ở giai đoạn 2",
    enabled: false,
    phase2: true,
  },
  {
    id: "faq",
    order: 12,
    name: "Hỏi đáp & Chính sách",
    description: "Lấy từ menu Chính sách & Hỏi đáp",
    enabled: true,
  },
  {
    id: "consultation",
    order: 13,
    name: "CTA cuối & Form tư vấn",
    description: "Gửi về menu Yêu cầu tư vấn",
    enabled: true,
  },
];

function mergeHomepageSections(
  savedSections: HomepageSectionConfig[] | undefined,
): HomepageSectionConfig[] {
  if (!Array.isArray(savedSections) || savedSections.length === 0) {
    return DEFAULT_HOMEPAGE_SECTIONS;
  }

  const savedById = new Map(savedSections.map((section) => [section.id, section]));
  const merged = DEFAULT_HOMEPAGE_SECTIONS.map((defaultSection) => {
    const existing = savedById.get(defaultSection.id);
    return existing ? { ...defaultSection, ...existing } : { ...defaultSection };
  });

  const hasAllDefaultIds = DEFAULT_HOMEPAGE_SECTIONS.every((section) =>
    savedById.has(section.id),
  );
  if (hasAllDefaultIds) {
    return [...merged]
      .sort((a, b) => a.order - b.order)
      .map((section, index) => ({ ...section, order: index + 1 }));
  }

  return merged.map((section, index) => ({ ...section, order: index + 1 }));
}

export const DEFAULT_PUBLIC_SETTINGS: PublicSiteSettings = {
  site_name: SITE_SETTINGS.site_name,
  hotline: SUPPORT_INFO.hotline,
  support_email: SUPPORT_INFO.email,
  working_hours: SUPPORT_INFO.workingHours,
  faqs_list: [],
  zalo_url: SUPPORT_INFO.zaloUrl,
  fanpage_url: SUPPORT_INFO.fanpageUrl,
  community_group_url: SUPPORT_INFO.communityGroupUrl,
  community_group_name: SUPPORT_INFO.communityGroupName,
  community_members: SUPPORT_INFO.communityMembers || "12.000+",
  youtube_tiktok_url: "",
  company_name: "",
  tax_id: "",
  company_address: "",
  homepage_sections: DEFAULT_HOMEPAGE_SECTIONS,
  banners: [],
  active_banners: {
    home_hero: null,
    announcement_bar: null,
    home_after_courses: null,
    home_community: null,
    course_detail_bottom: null,
  },
  landing_content: DEFAULT_LANDING_CONTENT,
  meta_title: SITE_SETTINGS.meta_title,
  meta_description: SITE_SETTINGS.meta_description,
  og_image: "/images/ebook-cover.jpg",
  favicon: "/logo-tab-1.png",
  google_site_verification: SITE_SETTINGS.google_site_verification,
  google_analytics_id: SITE_SETTINGS.google_analytics_tracking_id,
  gtm_id: "",
  facebook_pixel_id: "",
  send_purchase_event: true,
  robots_txt:
    "User-agent: *\nAllow: /\nDisallow: /checkout/\nDisallow: /tai-lieu/\nDisallow: /api/",
  noindex: false,
  primary_domain: SITE_SETTINGS.site_url,
  www_redirect: "www",
  redirects_301: [],
  schema_organization: true,
  schema_course: true,
  schema_faq: true,
  schema_breadcrumb: true,
  schema_article: false,
};

const LEGACY_DOMAIN_PATTERN =
  /^https?:\/\/(?:www\.)?(?:engnest\.vn|brightlingo-fe(?:-[a-z0-9-]+)?\.vercel\.app|tuhoctienganh-edu\.vercel\.app)(?:\/.*)?$/i;

const LEGACY_SUPPORT_EMAIL_PATTERN =
  /^(?:hotro|support)@(?:engnest|brightlingo)\.vn$/i;

export function normalizePrimaryDomain(raw?: string): string {
  const clean = (raw || "").trim().replace(/\/+$/, "");
  if (!clean || LEGACY_DOMAIN_PATTERN.test(clean)) {
    return SITE_SETTINGS.site_url.replace(/\/+$/, "");
  }
  return clean;
}

function normalizeSupportEmail(raw?: string): string {
  const clean = (raw || "").trim();
  if (!clean || LEGACY_SUPPORT_EMAIL_PATTERN.test(clean)) {
    return SUPPORT_INFO.email;
  }
  return clean;
}

export const siteSettingsApi = {
  getPublicSettings: async (options?: {
    cached?: boolean;
  }): Promise<PublicSiteSettings> => {
    const backendUrl = getApiBaseUrl();
    const isLocalBuild =
      typeof window === "undefined" &&
      process.env.npm_lifecycle_event === "build" &&
      (backendUrl.includes("localhost") || backendUrl.includes("127.0.0.1"));

    if (!isLocalBuild) {
      try {
        const res = await fetch(
          `${backendUrl}/api/settings/public`,
          options?.cached ? undefined : { cache: "no-store" },
        );
        if (res.ok) {
          const json = await res.json();
          const data = (json?.data || json || {}) as Partial<PublicSiteSettings> & {
            landing_content?: PartialLandingContentConfig;
          };
          return {
            ...DEFAULT_PUBLIC_SETTINGS,
            ...data,
            primary_domain: normalizePrimaryDomain(data.primary_domain),
            support_email: normalizeSupportEmail(data.support_email),
            google_analytics_id:
              (data.google_analytics_id || "").trim() ||
              SITE_SETTINGS.google_analytics_tracking_id,
            google_site_verification:
              (data.google_site_verification || "").trim() ||
              SITE_SETTINGS.google_site_verification,
            company_name: "",
            tax_id: "",
            company_address: "",
            zalo_url: "",
            faqs_list: Array.isArray(data.faqs_list) ? data.faqs_list : [],
            homepage_sections: mergeHomepageSections(data.homepage_sections),
            active_banners: {
              ...DEFAULT_PUBLIC_SETTINGS.active_banners,
              ...(data.active_banners || {}),
            },
            landing_content: mergeLandingContent(data.landing_content),
          };
        }
      } catch {
        // Fallback silently when API is offline
      }
    }

    return DEFAULT_PUBLIC_SETTINGS;
  },
};
