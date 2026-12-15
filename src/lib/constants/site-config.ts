export const SITE_SETTINGS = {
  site_url:
    process.env.NEXT_PUBLIC_CLIENT_URL || "https://www.tienganhtainha.com",
  site_name: "EngNest",
  meta_title: "EngNest – Nền tảng học tiếng Anh online thực chiến",
  meta_description:
    "Nền tảng cung cấp khóa học và tài liệu số tiếng Anh chất lượng cao, thiết thực cho người Việt. Tinh gọn lý thuyết, tập trung phản xạ thực tế, học trọn đời không phí duy trì.",
  google_analytics_tracking_id:
    process.env.NEXT_PUBLIC_GA_ID || "G-07V9Q74N45",
  google_site_verification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
};

/**
 * Thông tin liên hệ & mạng xã hội dùng chung cho Header, Footer, khối Cộng đồng và Form tư vấn.
 * Sau này lấy từ CMS (Giao diện & Banner › Liên kết, mạng xã hội & cộng đồng).
 */
export const SUPPORT_INFO = {
  hotline: "1900 8989",
  email: "tuhoctienganh.edu@gmail.com",
  workingHours: "08:00 - 22:00 mỗi ngày",
  zaloUrl: "",
  fanpageUrl: "https://facebook.com/",
  communityGroupUrl: "",
  communityGroupName: "Cộng đồng Tự học tiếng Anh EngNest",
  communityMembers: "",
} as const;
