/**
 * Khai báo tập trung toàn bộ đường dẫn ảnh tĩnh của dự án.
 * Giúp dễ dàng quản lý, thay đổi và import vào các component khác.
 */

// Đổi đường dẫn static import ở đây
import logoHeader from "@/assets/images/logo-header.png";
import logoTab from "@/assets/images/logo-tab-1.png";
import heroStudent from "@/assets/images/hero-student.jpg";
import courseImg1 from "@/assets/images/khoa-hoc-images-1.jpg";
import courseImg2 from "@/assets/images/khoa-hoc-images-2.jpg";
import courseImg3 from "@/assets/images/khoa-hoc-images-3.png";
import courseImg4 from "@/assets/images/khoa-hoc-images-4.jpg";
import ebookCover from "@/assets/images/ebook-landing/ebook-cover.jpg";
import feedbackHoBaoNgoc from "@/assets/images/ebook-landing/feedback-ho-bao-ngoc.jpg";
import feedbackDailyDescription from "@/assets/images/ebook-landing/feedback-daily-description.jpg";
import feedbackBasicCommunication from "@/assets/images/ebook-landing/feedback-basic-communication.jpg";
import feedbackElisaHiep from "@/assets/images/ebook-landing/feedback-elisa-hiep.jpg";

export const IMAGES = {
  // --- BRANDING ---
  LOGO: logoHeader,
  LOGO_HEADER: logoHeader,
  LOGO_TAB: logoTab,
  FAVICON: "/logo-tab-1.png",

  // --- HERO & BANNERS ---
  HERO_BANNER: heroStudent,

  // --- EBOOK LANDING ---
  EBOOK_LANDING: {
    COVER: ebookCover,
    FEEDBACK_HO_BAO_NGOC: feedbackHoBaoNgoc,
    FEEDBACK_DAILY_DESCRIPTION: feedbackDailyDescription,
    FEEDBACK_BASIC_COMMUNICATION: feedbackBasicCommunication,
    FEEDBACK_ELISA_HIEP: feedbackElisaHiep,
  },

  // --- COURSES ---
  COURSES: {
    COURSE_1: courseImg1,
    COURSE_2: courseImg2,
    COURSE_3: courseImg3,
    COURSE_4: courseImg4,
  },

  // --- ICONS (Nếu dùng ảnh thay vì svg/lucide) ---
  
  // --- MOCKUP USERS / TESTIMONIALS ---
};
