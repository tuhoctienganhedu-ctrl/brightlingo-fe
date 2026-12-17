import type { StaticImageData } from "next/image";
import { IMAGES } from "@/lib/constants/images";

export interface LandingGiftTag {
  id: string;
  label: string;
  title: string;
}

export interface HeroFeatureHighlight {
  id: string;
  title: string;
  description: string;
}

export interface PainPointItem {
  id: string;
  orderLabel: string;
  description: string;
}

export interface RootCauseItem {
  id: string;
  badgeLabel: string;
  title: string;
  problem: string;
  solution: string;
}

export interface ConnectedSpeechExample {
  id: string;
  chipLabel: string;
  textbookForm: string;
  nativeSpokenForm: string;
  explanation: string;
}

export interface ReaderFeedbackItem {
  id: string;
  image: StaticImageData;
  alt: string;
}

export interface ReaderFeedbackEntry {
  id: string;
  imageUrl: string;
  alt: string;
}

export type CatalogProductFilter = "ALL" | "EBOOK" | "COURSE";

export interface LandingContentConfig {
  checkoutCourseSlug: string;
  catalogDefaultFilter: CatalogProductFilter;
  hero: {
    secondaryCtaText: string;
    secondaryCtaHref: string;
    metaPills: string[];
    bonusTags: LandingGiftTag[];
    featureHighlights: HeroFeatureHighlight[];
  };
  painAndCauses: {
    painEyebrow: string;
    painTitle: string;
    painCalloutLead: string;
    painCalloutQuote: string;
    painCalloutBody: string;
    painPoints: PainPointItem[];
    causesEyebrow: string;
    causesTitle: string;
    causesDescription: string;
    causes: RootCauseItem[];
    quoteText: string;
    quoteSource: string;
  };
  connectedSpeech: {
    eyebrow: string;
    title: string;
    description: string;
    textbookLabel: string;
    nativeSpokenLabel: string;
    examples: ConnectedSpeechExample[];
  };
  authorAndFeedback: {
    authorEyebrow: string;
    authorTitle: string;
    authorParagraphs: string[];
    authorQuoteText: string;
    authorQuoteSource: string;
    scienceTitle: string;
    scienceDescription: string;
    feedbackEyebrow: string;
    feedbackTitle: string;
    feedbackDescription: string;
    feedbackItems: ReaderFeedbackEntry[];
  };
  roadmapAndAudience: {
    roadmapEyebrow: string;
    roadmapTitle: string;
    roadmapDescription: string;
    roadmapStages: RoadmapStageItem[];
    curveBadgeLabel: string;
    curveHeading: string;
    curveDescription: string;
    curveTakeaway: string;
    routineEyebrow: string;
    routineTitle: string;
    routineDescription: string;
    routineSlots: DailyRoutineSlot[];
    fiveMinutesLead: string;
    fiveMinutesBody: string;
    audienceEyebrow: string;
    audienceTitle: string;
    audienceGroups: AudienceGroupItem[];
    notSuitableTitle: string;
    notSuitableReasons: string[];
  };
  bookContentAndGifts: {
    chaptersEyebrow: string;
    chaptersTitle: string;
    chaptersDescription: string;
    chapters: BookChapterItem[];
    previewEyebrow: string;
    previewTitle: string;
    previewDescription: string;
    previewChapterLabel: string;
    previewChapterTitle: string;
    previewIntroParagraphs: string[];
    previewHighlightsTitle: string;
    previewHighlightsList: string[];
    previewSection11Title: string;
    previewSection11Lead: string;
    previewSection11ListIntro: string;
    previewSection11Bullets: string[];
    previewSection11ClosingParagraphs: string[];
    previewGoalHeading: string;
    previewGoalIntro: string;
    previewGoalBullets: string[];
    previewExpandLabel: string;
    previewSection12Title: string;
    previewSection12Body: string;
    previewSections?: PreviewSectionItem[];
    previewFooterPrompt: string;
    previewFooterCtaText: string;
    previewFooterCtaHref: string;
    giftsEyebrow: string;
    giftsTitle: string;
    giftsDescription: string;
    gifts: BonusGiftItem[];
    bundleEyebrow: string;
    bundleIncludedItems: string[];
    bundleDisplayPrice: string;
    bundleDailyBreakdownNote: string;
    bundleCtaText: string;
    bundleCtaHref: string;
  };
  communityAndFinalCta: {
    communityPerks: string[];
    finalCtaTitle: string;
    finalCtaDescription: string;
    finalCtaQuoteText: string;
    finalCtaAuthorName: string;
  };
}

export interface RoadmapStageItem {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  isHighlighted?: boolean;
}

export interface DailyRoutineSlot {
  id: string;
  periodTitle: string;
  activities: readonly string[];
}

export interface BookChapterItem {
  id: string;
  chapterNumber: string;
  title: string;
  summary: string;
  subItems?: string[];
}

export interface PreviewSectionItem {
  id: string;
  title: string;
  lead: string;
  listIntro?: string;
  bullets: string[];
  closingParagraphs: string[];
  calloutHeading?: string;
  calloutIntro?: string;
  calloutBullets: string[];
  isCollapsible?: boolean;
  expandLabel?: string;
}

export interface BonusGiftItem {
  id: string;
  badgeLabel: string;
  title: string;
  description: string;
}

export interface AudienceGroupItem {
  id: string;
  title: string;
  description: string;
}

/**
 * 1. HERO SECTION CONTENT
 */
export const HERO_LANDING_CONTENT = {
  badgeText: "Ebook + 2 quà tặng + cộng đồng cùng học",
  titleMain: "Học tiếng Anh bao năm vẫn chưa dám mở miệng?",
  titleHighlight: "Không phải bạn thiếu năng khiếu.",
  subtitlePrefix:
    "Chỉ là chưa ai chỉ bạn cách tự tạo ra môi trường tiếng Anh ngay trong ngày thường của mình. ",
  bookTitle: "“Tôi tự học tiếng Anh”",
  subtitleSuffix:
    " là lộ trình 6 tháng, mỗi ngày ít nhất 30 phút, của một người mẹ 3 con từng học một mình ở Việt Nam, khi xung quanh không có ai nói tiếng Anh.",
  primaryCtaText: "Nhận ebook + quà tặng · 199.000đ",
  primaryCtaHref: "/#khoa-hoc-noi-bat",
  secondaryCtaText: "Xem bên trong cuốn sách →",
  secondaryCtaHref: "/#noi-dung",
  coverAlt: "Bìa ebook Tôi tự học tiếng Anh của Trịnh Nhung",
  metaPills: [
    "12 chương · 171 trang",
    "Lộ trình 6 tháng",
    "30 phút mỗi ngày",
    "Học ngay tại nhà",
  ] as readonly string[],
  bonusTags: [
    {
      id: "hero-gift-1",
      label: "+ QUÀ 1",
      title: "Khóa phát âm chuẩn giọng Mỹ",
    },
    {
      id: "hero-gift-2",
      label: "+ QUÀ 2",
      title: "Prompt luyện nói với AI theo trình độ",
    },
  ] as readonly LandingGiftTag[],
  featureHighlights: [
    {
      id: "ebook-structure",
      title: "12 chương · 171 trang",
      description:
        "Từng kỹ thuật thực hành cụ thể, kèm phần Việc cần làm ngay cuối mỗi chương.",
    },
    {
      id: "daily-roadmap",
      title: "Lộ trình 6 tháng · 30 phút/ngày",
      description:
        "Học nhẹ nhàng, đều đặn ngay tại nhà; thanh toán QR tự động nhận link qua email.",
    },
    {
      id: "gifts-and-community",
      title: "Kèm 2 quà tặng + cộng đồng",
      description:
        "Khóa phát âm chuẩn giọng Mỹ, Prompt luyện nói với AI và cộng đồng cùng giữ nhịp học.",
    },
  ] as readonly HeroFeatureHighlight[],
} as const;

/**
 * 2. NỖI ĐAU NGƯỜI HỌC (PAIN POINTS)
 */
export const PAIN_SECTION_CONTENT = {
  eyebrow: "Có phải bạn đang như thế này?",
  title: "Học tiếng Anh đã nhiều năm nhưng vẫn chưa “dùng được”",
  calloutLead: "Rồi một giọng nói nhỏ vang lên: ",
  calloutQuote: "“Chắc mình không có năng khiếu học ngôn ngữ.”",
  calloutBody:
    "Không phải vậy. Ngay chương 1, cuốn sách gọi tên điều này: đó chỉ là phản ứng cảm xúc khi chưa thấy kết quả. Đa số mọi người bỏ cuộc đúng lúc đường cong học tập còn phẳng.",
} as const;

export const PAIN_POINTS: readonly PainPointItem[] = [
  {
    id: "pain-01",
    orderLabel: "01",
    description:
      "Học mấy năm, có người cả chục năm, mà vẫn không dùng được để giao tiếp.",
  },
  {
    id: "pain-02",
    orderLabel: "02",
    description:
      "Xem phim, nghe người ta nói: không hiểu gì nếu thiếu phụ đề.",
  },
  {
    id: "pain-03",
    orderLabel: "03",
    description:
      "Câu đã có trong đầu, mở miệng ra là đơ. Sợ nói sai nên im luôn.",
  },
  {
    id: "pain-04",
    orderLabel: "04",
    description:
      "Công việc cần tiếng Anh nhưng bạn né: họp, email, gặp đối tác nước ngoài.",
  },
  {
    id: "pain-05",
    orderLabel: "05",
    description:
      "Đăng ký khóa, tải app, được vài tuần là dừng. Không biết cách giữ nhịp học đều.",
  },
  {
    id: "pain-06",
    orderLabel: "06",
    description:
      "Không có thời gian đến trung tâm, và không biết đưa tiếng Anh vào cuộc sống hằng ngày.",
  },
] as const;

/**
 * 3. VẤN ĐỀ THẬT SỰ (3 NGUYÊN NHÂN)
 */
export const ROOT_CAUSES_SECTION_CONTENT = {
  eyebrow: "Vấn đề thật sự",
  title:
    "Bạn đang học tiếng Anh như một môn học, chứ chưa phải một phần của cuộc sống",
  description:
    "Người nói tiếng Anh giỏi mà tác giả từng gặp đều có một điểm chung. Họ không có “siêu năng lực”. Họ sống trong tiếng Anh gần như cả ngày, ngay tại nơi họ đang ở.",
  quoteText:
    "“Nơi bạn sống không quyết định kết quả. Môi trường bạn chủ động tạo ra mới quyết định.”",
  quoteSource: "Trịnh Nhung, “Tôi tự học tiếng Anh”, chương 2",
} as const;

export const ROOT_CAUSES: readonly RootCauseItem[] = [
  {
    id: "cause-1",
    badgeLabel: "NGUYÊN NHÂN 1",
    title: "Tiếng Anh chỉ xuất hiện một buổi mỗi tuần",
    problem:
      "Sáu ngày còn lại, bạn không nghe, không đọc, không nói. Đến buổi sau, bạn quay về đúng chỗ cũ.",
    solution:
      "→ Sách chỉ cách nhúng mình vào tiếng Anh từ sáng đến tối, ngay tại nhà (Immersion).",
  },
  {
    id: "cause-2",
    badgeLabel: "NGUYÊN NHÂN 2",
    title: "Bạn nghĩ bằng tiếng Việt rồi mới dịch",
    problem:
      "Hai bước trong đầu khiến bạn nói chậm, ngập ngừng, và có lúc đầu óc trống rỗng dù biết rõ mình muốn nói gì.",
    solution:
      "→ Sách dạy cách suy nghĩ bằng tiếng Anh, bắt đầu từ những việc rất nhỏ, và luyện nói một mình 5 phút mỗi ngày.",
  },
  {
    id: "cause-3",
    badgeLabel: "NGUYÊN NHÂN 3",
    title: "Miệng bạn chưa được luyện, và tai chưa quen tiếng Anh thật",
    problem:
      "Hiểu rồi mà nói không ra, vì cơ miệng chưa có “trí nhớ cơ bắp”. Còn tiếng Anh trong sách vở khác tiếng Anh người ta nói ngoài đời.",
    solution:
      "→ Sách có hệ thống luyện phát âm, nối âm, nuốt âm, transcript và shadowing.",
  },
] as const;

/**
 * 4. DEMO TIẾNG ANH THẬT (CONNECTED SPEECH)
 */
export const CONNECTED_SPEECH_SECTION_CONTENT = {
  eyebrow: "Thử một chút",
  title:
    "Vì sao bạn nghe không hiểu? Vì người thật không nói như sách giáo khoa.",
  description:
    "Chọn một cụm từ bên dưới để thấy người bản xứ thực sự nói gì. Đây là “connected speech”, phần mà trường lớp ít khi giải thích, và là nội dung các chương 9 đến 11 của cuốn sách.",
  textbookLabel: "SÁCH GIÁO KHOA",
  nativeSpokenLabel: "NGƯỜI BẢN XỨ NÓI",
} as const;

export const CONNECTED_SPEECH_EXAMPLES: readonly ConnectedSpeechExample[] = [
  {
    id: "demo-next-day",
    chipLabel: "next day",
    textbookForm: "next day",
    nativeSpokenForm: "nex day",
    explanation:
      "Âm /t/ đứng giữa hai phụ âm gần như biến mất. Đây là elision (nuốt âm), chương 9.",
  },
  {
    id: "demo-want-to",
    chipLabel: "I want to go",
    textbookForm: "I want to go",
    nativeSpokenForm: "I wanna go",
    explanation:
      "Người bản xứ chọn cách ngắn và dễ nói hơn. Nghe “wanna” mà không biết, bạn sẽ tưởng mình nghe sai. Chương 9 và 11.",
  },
  {
    id: "demo-input",
    chipLabel: "input",
    textbookForm: "input",
    nativeSpokenForm: "imput",
    explanation:
      "Âm /n/ chuyển thành /m/ vì đứng trước /p/. Đây là assimilation (đồng hóa âm), chương 10.",
  },
  {
    id: "demo-dont-you",
    chipLabel: "don’t you",
    textbookForm: "don’t you",
    nativeSpokenForm: "don’tchu",
    explanation: "Hai âm hòa vào nhau thành một âm mới. Chương 10.",
  },
  {
    id: "demo-pick-it-up",
    chipLabel: "pick it up",
    textbookForm: "pick it up",
    nativeSpokenForm: "pickitup",
    explanation:
      "Âm cuối của từ này nối sang từ sau, nghe như một dòng âm thanh liên tục. Đây là catenation (nối âm), chương 11.",
  },
] as const;

/**
 * 5. TÁC GIẢ TRỊNH NHUNG
 */
export const AUTHOR_SECTION_CONTENT = {
  eyebrow: "Người viết cuốn sách",
  title:
    "Trịnh Nhung: học tiếng Anh một mình, giữa những ngày bận rộn của một người mẹ",
  paragraphs: [
    "Có giai đoạn Nhung vừa sinh bé thứ ba, đang sống ở Việt Nam, và xung quanh không có ai nói tiếng Anh. Trình độ lúc đó gần như bằng không.",
    "Không có người để luyện nói cùng, Nhung nói chuyện với chính mình bằng tiếng Anh, mỗi ngày, trong nhiều tháng. Chị đạt khoảng 70–80% trình độ hiện tại trước khi thật sự nói chuyện với một người khác.",
    "Hôm nay, Nhung nhận dự án từ khách hàng Mỹ trong lĩnh vực marketing, nói tiếng Anh cả ngày. Từ một giọng đậm accent Việt Nam, giờ người Mỹ nhận xét giọng của chị trầm và dễ nghe. Cuốn sách này là chính những bước chị đã làm.",
  ] as readonly string[],
  quoteText:
    "“Mình không nói rằng bạn có thể trở nên lưu loát chỉ trong hai tháng… đó chỉ là một lời quảng cáo không thực tế mà bạn thường thấy trên internet.”",
  quoteSource: "Chương 2",
  scienceTitle: "Không phải mẹo, mà là khoa học học tập.",
  scienceDescription:
    "Các kỹ thuật trong sách dựa trên spaced repetition, neuroplasticity, emotional memory, comprehensible input, rồi được Nhung biến thành việc làm cụ thể mỗi ngày.",
} as const;

/**
 * 6. PHẢN HỒI NGƯỜI ĐỌC
 */
export const READER_FEEDBACK_SECTION_CONTENT = {
  eyebrow: "Phản hồi từ người đọc",
  title:
    "Họ đã bắt đầu thực hành. Đây là những gì họ nhắn lại cho tác giả.",
  description:
    "Ảnh chụp nguyên văn các tin nhắn Messenger gửi sau khi người đọc áp dụng các phương pháp trong sách.",
} as const;

export const READER_FEEDBACK_ITEMS: readonly ReaderFeedbackItem[] = [
  {
    id: "feedback-ho-bao-ngoc",
    image: IMAGES.EBOOK_LANDING.FEEDBACK_HO_BAO_NGOC,
    alt: "Tin nhắn Messenger của Hồ Bảo Ngọc: “Mình vừa đọc xong sách của Nhung viết. Sách viết hay quá. Dễ hiểu và phương pháp cũng rất cụ thể để áp dụng nữa…”",
  },
  {
    id: "feedback-daily-description",
    image: IMAGES.EBOOK_LANDING.FEEDBACK_DAILY_DESCRIPTION,
    alt: "Tin nhắn Messenger của một người đọc: “Cách chị hướng dẫn học tiếng Anh là mô tả mọi thứ xung quanh hằng ngày. Rất rất hữu ích ạ.”",
  },
  {
    id: "feedback-basic-communication",
    image: IMAGES.EBOOK_LANDING.FEEDBACK_BASIC_COMMUNICATION,
    alt: "Tin nhắn Messenger của một người đọc: “Nay em thấy em có thể giao tiếp được cơ bản với người nước ngoài rồi ạ.”",
  },
  {
    id: "feedback-elisa-hiep",
    image: IMAGES.EBOOK_LANDING.FEEDBACK_ELISA_HIEP,
    alt: "Tin nhắn Messenger của Elisa Hiệp: “Đây là hành động thường xuyên em hay làm cho con em. Nên em tự nói tiếng Anh, mà có nhờ ChatGPT.”",
  },
] as const;

/**
 * 7. LỘ TRÌNH THỰC HÀNH & ĐƯỜNG CONG HỌC TẬP
 */
export const ROADMAP_SECTION_CONTENT = {
  eyebrow: "Lộ trình",
  title:
    "Một chương trình để thực hành, không phải cuốn sách đọc xong rồi để đó",
  description:
    "Bạn có thể đọc hết sách trong một, hai ngày. Nhưng như tác giả nói thẳng: đọc ebook không mang lại fluency, thực hành mới mang lại. Vì thế lộ trình được chia nhỏ, nhẹ nhàng, lặp lại theo thời gian.",
  curveAriaLabel:
    "Đường cong học tập: giai đoạn đầu gần như phẳng, sau đó tăng tốc, rồi chậm lại ở trình độ nâng cao",
  curveBadgeLabel: "Dễ bỏ cuộc ở đây",
  curveHeading: "Chậm lúc đầu là bình thường",
  curveDescription:
    "Giai đoạn đầu đường cong gần như phẳng, và đó là lúc đa số mọi người nói “mình không có năng khiếu”. Sau một thời gian, việc học tăng tốc mạnh mẽ: bạn nghe hiểu nhiều hơn, nói câu dài hơn, và có những cuộc hội thoại đầu tiên với sự tự tin.",
  curveTakeaway: "Sách giúp bạn đi qua đoạn “phẳng” mà không bỏ cuộc.",
} as const;

export const ROADMAP_STAGES: readonly RoadmapStageItem[] = [
  {
    id: "roadmap-stage-1",
    stepNumber: 1,
    title: "Nền tảng · ngay bây giờ",
    description:
      "Đọc chương 1, 2, 3 và bắt đầu hòa mình vào tiếng Anh ngay lập tức.",
  },
  {
    id: "roadmap-stage-2",
    stepNumber: 2,
    title: "Học theo tuần · mỗi 7 ngày",
    description:
      "Mỗi tuần một bài học mới, xây tiếp trên tuần trước. Vừa đọc vừa thực hành.",
  },
  {
    id: "roadmap-stage-3",
    stepNumber: 3,
    title: "Luyện mỗi ngày · phần quan trọng nhất",
    description:
      "Áp dụng đều đặn hằng ngày, ít nhất 30 phút, theo bảng hệ thống luyện tập ở cuối sách.",
    isHighlighted: true,
  },
] as const;

/**
 * 8. MỘT NGÀY TIẾNG ANH (DÀNH CHO NGƯỜI BẬN)
 */
export const DAILY_ROUTINE_SECTION_CONTENT = {
  eyebrow: "Dành cho người bận",
  title:
    "Không cần thêm giờ học. Chỉ cần dùng những khoảng nhỏ bạn đã có.",
  description:
    "Nhịp sống của sinh viên, người đi làm 9 tiếng mỗi ngày hay người đã có gia đình đều khác nhau. Vì vậy sách đưa cho bạn một khung linh hoạt, không phải khuôn cứng. Bạn bắt đầu từ khoảng thời gian dễ nhất, rồi mở rộng dần.",
  fiveMinutesLead: "Chỉ có 5 phút?",
  fiveMinutesBody:
    "Vẫn bắt đầu được. Sách có sẵn những bài tập 5–10 phút mỗi ngày: nghĩ bằng tiếng Anh, tự nói chuyện với chính mình, ôn lại một ngày. Sự đều đặn quan trọng hơn sự hoàn hảo.",
} as const;

export const DAILY_ROUTINE_SLOTS: readonly DailyRoutineSlot[] = [
  {
    id: "routine-morning",
    periodTitle: "Buổi sáng",
    activities: [
      "Nghe tiếng Anh lúc đánh răng, pha cà phê",
      "Nói to việc mình đang làm: “I’m boiling water.”",
      "Nói ba điều bạn đã làm hôm nay",
      "Đọc hoặc xem 10–15 phút",
    ],
  },
  {
    id: "routine-afternoon",
    periodTitle: "Buổi chiều",
    activities: [
      "10 phút giờ nghỉ trưa với video hoặc podcast bạn thích",
      "Ghi lại từ và cụm từ mới vào điện thoại",
      "Nghe khi lái xe, đi bộ, đi xe buýt thay vì lướt mạng",
      "Nghe nhạc tiếng Anh kèm lời bài hát",
    ],
  },
  {
    id: "routine-evening",
    periodTitle: "Buổi tối",
    activities: [
      "Xem phim, series bằng tiếng Anh",
      "Bắt chước nhân vật nói",
      "Ôn từ vựng khoảng 10 phút",
      "Vài phút nghĩ bằng tiếng Anh trước khi ngủ",
    ],
  },
] as const;

/**
 * 9. NỘI DUNG 12 CHƯƠNG
 */
export const BOOK_CHAPTERS_SECTION_CONTENT = {
  eyebrow: "Bên trong cuốn sách",
  title: "12 chương, mỗi chương là một kỹ thuật bạn làm được ngay hôm nay",
  description:
    "Cuối mỗi chương có phần “Việc cần làm” để bạn không chỉ đọc mà thực hành ngay trong lúc đọc.",
} as const;

export const BOOK_CHAPTERS: readonly BookChapterItem[] = [
  {
    id: "chapter-01",
    chapterNumber: "01",
    title: "Lời mở đầu",
    summary:
      "Đích đến của cuốn sách, nguyên tắc “học nhẹ nhàng, đều đặn, lặp lại theo thời gian” (spaced learning), lộ trình 6 tháng và đường cong học tập: vì sao giai đoạn đầu thấy chậm vẫn là bình thường.",
  },
  {
    id: "chapter-02",
    chapterNumber: "02",
    title: "Nhúng mình vào môi trường tiếng Anh (Immersion)",
    summary:
      "Quy tắc 80/20 giữa học thụ động và chủ động. Hai phiên bản để chọn: đơn giản (30 phút đến 1 giờ mỗi ngày) hoặc đầy đủ sáng, chiều, tối. Cách chọn phim, podcast, vlog bạn thật sự thích.",
  },
  {
    id: "chapter-03",
    chapterNumber: "03",
    title: "Suy nghĩ bằng tiếng Anh (Thinking in English)",
    summary:
      "Bỏ thói quen dịch trong đầu. Bốn bài tập bắt đầu từ chính việc bạn đang làm, cách đặt nhắc nhở và biến việc này thành thói quen chỉ với 5 đến 10 phút mỗi ngày.",
  },
  {
    id: "chapter-04",
    chapterNumber: "04",
    title: "Self-talk Techniques",
    summary:
      "Luyện nói một mình, không áp lực, không sợ bị đánh giá. Năm cách thực hành: mô tả việc đang làm, kể lại một ngày, nói về kế hoạch, tập trước phỏng vấn hoặc cuộc họp, nói về điều bạn thích. Có cả nói trước gương và ghi âm.",
  },
  {
    id: "chapter-05",
    chapterNumber: "05",
    title: "Ngôn ngữ học thần kinh và sự ghi nhớ",
    summary:
      "Vì sao học danh sách từ rời rạc gần như không hiệu quả, và cách gắn từ vựng với cảm xúc để nhớ nhanh, nhớ lâu.",
  },
  {
    id: "chapter-06",
    chapterNumber: "06",
    title: "Reminders and Repetition",
    summary:
      "Viết lại ký ức của chính bạn bằng tiếng Anh, sửa, đọc to và ôn theo lịch ngày 1, 2, 4, 7. Từ vựng ở lại vì gắn với câu chuyện của bạn.",
  },
  {
    id: "chapter-07",
    chapterNumber: "07",
    title: "Ôn lại một ngày bằng tiếng Anh (Daily Recaps)",
    summary:
      "Bài tập 5 đến 10 phút mỗi ngày kéo tiếng Anh ra khỏi sách vở. Cách nhờ AI gợi ý nhiều cách diễn đạt cho cùng một ý để vốn từ lớn lên theo đúng cuộc sống của bạn.",
  },
  {
    id: "chapter-08",
    chapterNumber: "08",
    title: "Kỹ thuật luyện phát âm (Pronunciation Techniques)",
    summary:
      "Dùng công cụ AI tạo giọng chuẩn làm “bản tham chiếu”: nghe, đọc lại, ghi âm, so sánh và sửa. Tác giả nói bản miễn phí của công cụ này là quá đủ.",
  },
  {
    id: "chapter-09",
    chapterNumber: "09",
    title: "Elision – Sự nuốt âm",
    summary:
      "Vì sao người bản xứ nói “nex day”, “I wanna go”. Ba trường hợp nuốt âm thường gặp và cách “thấm” chúng qua phim, podcast.",
  },
  {
    id: "chapter-10",
    chapterNumber: "10",
    title: "Assimilation – Sự đồng hóa âm",
    summary:
      "Một âm thay đổi vì âm đứng cạnh nó (input thành “imput”, don’t you thành “don’tchu”). Ba kiểu đồng hóa và cách đo tiến bộ của bạn.",
  },
  {
    id: "chapter-11",
    chapterNumber: "11",
    title: "Catenation and contractions",
    summary:
      "Nối âm, các dạng rút gọn như I’m, don’t, và những dạng chỉ dùng khi nói: gonna, wanna, gotta. Để bạn hiểu gần như mọi thứ khi xem phim.",
  },
  {
    id: "chapter-12",
    chapterNumber: "12",
    title: "Transcript và kỹ thuật shadowing",
    summary:
      "Trí nhớ cơ bắp của miệng, quy trình 4 bước luyện với video YouTube, kỹ thuật shadowing, và bảng hệ thống luyện tập hằng ngày cho toàn bộ chương trình.",
  },
] as const;

/**
 * 10. ĐỌC THỬ CHƯƠNG 1
 */
export const CHAPTER_ONE_PREVIEW_CONTENT = {
  eyebrow: "Đọc thử",
  title: "Đọc thử chương 1: Lời mở đầu",
  description:
    "Nghe tác giả nói trước khi bạn quyết định. Đây là phần đầu chương 1, trích nguyên văn từ cuốn sách.",
  chapterLabel: "Chương 1",
  chapterTitle: "Lời mở đầu",
  introParagraphs: [
    "Xin chào mọi người, mình là Nhung đây, cảm ơn các bạn đã lựa chọn cuốn sách này. Trước hết, xin chúc mừng bạn vì quyết định vừa rồi. Bởi vì việc đạt được sự thông thạo tiếng Anh thực sự không chỉ đơn giản là học thêm một kỹ năng mới. Đó là việc bạn đang mở ra một cánh cửa bước vào một thế giới hoàn toàn mới — một thế giới với nhiều cơ hội hơn, nhiều trải nghiệm hơn, cùng rất nhiều sự phát triển cả về cá nhân lẫn sự nghiệp.",
    "Mình nói điều này từ chính trải nghiệm của mình. Nhờ trình độ tiếng Anh lưu loát, có vô số cơ hội mới đã mở ra trong cuộc sống của mình, và nó đã thay đổi hoàn toàn cuộc sống của mình. Những gì bạn sắp đọc chính là công thức từng bước chính xác mà mình đã áp dụng để đạt được sự lưu loát thực sự.",
  ] as readonly string[],
  highlightsTitle: "Trong chương này bạn sẽ biết",
  highlightsList: [
    "Cuốn sách này giúp bạn đạt được điều gì",
    "Nguyên tắc cốt lõi: học nhẹ nhàng, đều đặn",
    "Lộ trình: đọc theo tuần, thực hành mỗi ngày",
    "Tư duy cần có và đường cong học tập",
    "Việc cần làm ngay sau chương này",
  ] as readonly string[],
  section11Title: "1.1 Cuốn sách này sẽ giúp bạn đạt được điều gì?",
  section11Lead:
    "Đây không phải là một cuốn sách thông thường để bạn đọc xong rồi để đó. Nó là một chương trình được thiết kế để giúp bạn đạt được sự thông thạo tiếng Anh theo cách tự nhiên nhất có thể. Mục tiêu của chúng ta là tái tạo, càng giống càng tốt, môi trường tương tự như môi trường của trẻ em bản xứ học tiếng Anh, nhưng được điều chỉnh phù hợp cho người trưởng thành.",
  section11ListIntro: "Bạn sẽ học được những kỹ thuật cụ thể để:",
  section11Bullets: [
    "Xây dựng vốn từ vựng",
    "Rèn luyện cơ bắp trí nhớ khi nói",
    "Cải thiện sự trôi chảy",
    "Tăng tốc độ nói",
  ] as readonly string[],
  section11ClosingParagraphs: [
    "Và quan trọng nhất, bạn sẽ học được những thói quen giúp bạn luôn sống trong môi trường tiếng Anh, nhưng không cảm thấy nặng nề hay nhàm chán.",
    "Những ý tưởng trong chương trình này không phải do mình tự nghĩ ra. Chúng đến từ khoa học thần kinh (neuroscience) và tâm lý học học tập (learning psychology). Điều mình làm chỉ là lấy những nguyên lý đó và biến chúng thành những kỹ thuật thực tế mà bạn có thể áp dụng ngay trong cuộc sống hàng ngày — những kỹ thuật đã giúp mình rất nhiều trong hành trình học tiếng Anh.",
  ] as readonly string[],
  goalHeading: "Đích đến của cuốn sách này",
  goalIntro:
    "Một số người muốn nói giống hệt người bản xứ. Theo mình, điều đó không thật sự cần thiết. Mục tiêu quan trọng nhất là:",
  goalBullets: [
    "nói tiếng Anh rõ ràng và chính xác",
    "nói được điều bạn muốn nói một cách tự nhiên",
    "hiểu phần lớn nội dung bạn nghe mà không cần phụ đề.",
  ] as readonly string[],
  expandLabel: "Đọc tiếp mục 1.2",
  section12Title:
    "1.2 Nguyên tắc cốt lõi: học nhẹ nhàng, đều đặn, lặp lại theo thời gian",
  section12Body:
    "Mình muốn nhấn mạnh ngay từ đầu: ít căng thẳng hơn — đây chính là ý tưởng cốt lõi của chương trình này. Học tiếng Anh để đạt được sự trôi chảy (fluency) không nên là một điều nặng nề. Nó không nên khiến bạn cảm thấy bực bội, áp lực hay quá tải. Việc học nên là một quá trình tự nhiên, nhẹ nhàng và bền vững theo thời gian. Mình sẽ nhắc lại điều này rất nhiều lần trong suốt chương trình.",
  footerPrompt:
    "Đây mới chỉ là phần mở đầu. 11 chương còn lại hướng dẫn từng kỹ thuật để bạn làm ngay hôm nay.",
  footerCtaText: "Nhận cả cuốn sách · 199.000đ",
  footerCtaHref: "/#khoa-hoc-noi-bat",
} as const;

/**
 * 11. QUÀ TẶNG KÈM
 */
export const BONUS_GIFTS_SECTION_CONTENT = {
  eyebrow: "Quà tặng kèm",
  title:
    "Hai món quà giúp bạn đi nhanh hơn ở hai chỗ khó nhất: phát âm và thực hành nói",
  description:
    "Cuốn sách cho bạn phương pháp. Hai món quà này cho bạn công cụ để bắt tay vào làm.",
} as const;

export const BONUS_GIFTS: readonly BonusGiftItem[] = [
  {
    id: "bonus-gift-1",
    badgeLabel: "QUÀ TẶNG 1",
    title: "Khóa phát âm chuẩn giọng Mỹ",
    description:
      "Đi cùng các chương về phát âm và connected speech trong sách. Bạn luyện phát âm theo giọng Mỹ chuẩn để người nghe hiểu bạn dễ dàng, và bạn tự tin hơn mỗi khi mở miệng.",
  },
  {
    id: "bonus-gift-2",
    badgeLabel: "QUÀ TẶNG 2",
    title: "Prompt luyện giao tiếp với AI theo trình độ",
    description:
      "Sao chép, dán vào công cụ AI bạn đang dùng và có ngay một người bạn luyện nói kiên nhẫn: không phán xét, không ngại, sẵn sàng bất cứ lúc nào, đúng với trình độ hiện tại của bạn.",
  },
] as const;

/**
 * 12. CỘNG ĐỒNG CÙNG HỌC
 */
export const COMMUNITY_LANDING_CONTENT = {
  eyebrow: "Cộng đồng",
  title:
    "Phương pháp là tự học. Nhưng giữ được thói quen thì dễ hơn khi có người đi cùng.",
  description:
    "Khi mua ebook, bạn được vào cộng đồng cùng học và thực hành các phương pháp trong sách. Bạn không phải đi qua đoạn đường cong còn phẳng một mình.",
} as const;

/**
 * 13. DÀNH CHO AI
 */
export const AUDIENCE_SECTION_CONTENT = {
  eyebrow: "Dành cho ai",
  title: "Dù lịch của bạn kín đến đâu, vẫn có chỗ cho tiếng Anh",
  notSuitableTitle: "Cuốn sách này chưa phù hợp nếu bạn…",
  notSuitableReasons: [
    "muốn nói lưu loát chỉ sau vài tuần. Tác giả không hứa điều đó, và nói thẳng rằng đó là quảng cáo không thực tế.",
    "định đọc xong rồi cất đi. Cuốn sách chỉ có tác dụng khi bạn luyện mỗi ngày.",
  ] as readonly string[],
} as const;

export const TARGET_AUDIENCE_GROUPS: readonly AudienceGroupItem[] = [
  {
    id: "audience-students",
    title: "Sinh viên",
    description:
      "Đổi cài đặt điện thoại sang tiếng Anh, nghe podcast trên xe buýt thay vì lướt mạng, xem phim thay vì xem chương trình tiếng Việt. Chuẩn bị sớm cho phỏng vấn đầu tiên bằng cách tập nói trước.",
  },
  {
    id: "audience-working-adults",
    title: "Người đi làm",
    description:
      "Tận dụng 10 phút giờ nghỉ trưa và thời gian di chuyển. Tập nói trước buổi họp, báo cáo với sếp, thuyết trình với đồng nghiệp, để nói rõ ràng và bình tĩnh hơn khi vào việc thật.",
  },
  {
    id: "audience-moms",
    title: "Mẹ bỉm sữa",
    description:
      "Gắn tiếng Anh vào chính việc bạn đang làm: nấu ăn, dỗ con (“Don’t worry. Mommy’s here.”). Học trong những khoảng nghỉ nhỏ, đúng cách tác giả đã làm khi vừa sinh bé thứ ba.",
  },
] as const;

/**
 * 14. TRỌN BỘ NHẬN ĐƯỢC (ƯU ĐÃI)
 */
export const BUNDLE_OFFER_CONTENT = {
  eyebrow: "Trọn bộ nhận được",
  includedItems: [
    "Ebook “Tôi tự học tiếng Anh” (12 chương, 171 trang)",
    "Quà tặng: Khóa phát âm chuẩn giọng Mỹ",
    "Quà tặng: Prompt luyện giao tiếp với AI theo trình độ",
    "Cộng đồng cùng học và thực hành",
  ] as readonly string[],
  displayPrice: "199.000đ",
  dailyBreakdownNote:
    "Chia ra cho 6 tháng luyện tập, chưa đến 1.200đ mỗi ngày.",
  ctaText: "Nhận ebook + quà tặng ngay",
  ctaHref: "/#khoa-hoc-noi-bat",
} as const;

/**
 * 15. CTA CUỐI (GHÉP VÀO CONSULTATION SECTION)
 */
export const FINAL_CTA_CONTENT = {
  title: "Sáu tháng nữa, bạn muốn tiếng Anh của mình đang ở đâu?",
  description:
    "Bạn vẫn có thể học như trước. Hoặc bắt đầu bằng 5 phút hôm nay, theo cách nhẹ nhàng nhưng đều đặn. Liên hệ Hotline bên dưới nếu bạn cần hỗ trợ chọn lộ trình phù hợp.",
  quoteText: "“Hẹn gặp bạn ở phiên bản tốt hơn của chính bạn.”",
  authorName: "Trịnh Nhung",
} as const;

export const DEFAULT_FEEDBACK_IMAGES_BY_ID: Readonly<
  Record<string, StaticImageData>
> = {
  "feedback-ho-bao-ngoc": IMAGES.EBOOK_LANDING.FEEDBACK_HO_BAO_NGOC,
  "feedback-daily-description": IMAGES.EBOOK_LANDING.FEEDBACK_DAILY_DESCRIPTION,
  "feedback-basic-communication":
    IMAGES.EBOOK_LANDING.FEEDBACK_BASIC_COMMUNICATION,
  "feedback-elisa-hiep": IMAGES.EBOOK_LANDING.FEEDBACK_ELISA_HIEP,
};

export const DEFAULT_LANDING_CONTENT: LandingContentConfig = {
  checkoutCourseSlug: "",
  catalogDefaultFilter: "EBOOK",
  hero: {
    secondaryCtaText: HERO_LANDING_CONTENT.secondaryCtaText,
    secondaryCtaHref: HERO_LANDING_CONTENT.secondaryCtaHref,
    metaPills: [...HERO_LANDING_CONTENT.metaPills],
    bonusTags: HERO_LANDING_CONTENT.bonusTags.map((tag) => ({ ...tag })),
    featureHighlights: HERO_LANDING_CONTENT.featureHighlights.map((item) => ({
      ...item,
    })),
  },
  painAndCauses: {
    painEyebrow: PAIN_SECTION_CONTENT.eyebrow,
    painTitle: PAIN_SECTION_CONTENT.title,
    painCalloutLead: PAIN_SECTION_CONTENT.calloutLead,
    painCalloutQuote: PAIN_SECTION_CONTENT.calloutQuote,
    painCalloutBody: PAIN_SECTION_CONTENT.calloutBody,
    painPoints: PAIN_POINTS.map((item) => ({ ...item })),
    causesEyebrow: ROOT_CAUSES_SECTION_CONTENT.eyebrow,
    causesTitle: ROOT_CAUSES_SECTION_CONTENT.title,
    causesDescription: ROOT_CAUSES_SECTION_CONTENT.description,
    causes: ROOT_CAUSES.map((item) => ({ ...item })),
    quoteText: ROOT_CAUSES_SECTION_CONTENT.quoteText,
    quoteSource: ROOT_CAUSES_SECTION_CONTENT.quoteSource,
  },
  connectedSpeech: {
    eyebrow: CONNECTED_SPEECH_SECTION_CONTENT.eyebrow,
    title: CONNECTED_SPEECH_SECTION_CONTENT.title,
    description: CONNECTED_SPEECH_SECTION_CONTENT.description,
    textbookLabel: CONNECTED_SPEECH_SECTION_CONTENT.textbookLabel,
    nativeSpokenLabel: CONNECTED_SPEECH_SECTION_CONTENT.nativeSpokenLabel,
    examples: CONNECTED_SPEECH_EXAMPLES.map((item) => ({ ...item })),
  },
  authorAndFeedback: {
    authorEyebrow: AUTHOR_SECTION_CONTENT.eyebrow,
    authorTitle: AUTHOR_SECTION_CONTENT.title,
    authorParagraphs: [...AUTHOR_SECTION_CONTENT.paragraphs],
    authorQuoteText: AUTHOR_SECTION_CONTENT.quoteText,
    authorQuoteSource: AUTHOR_SECTION_CONTENT.quoteSource,
    scienceTitle: AUTHOR_SECTION_CONTENT.scienceTitle,
    scienceDescription: AUTHOR_SECTION_CONTENT.scienceDescription,
    feedbackEyebrow: READER_FEEDBACK_SECTION_CONTENT.eyebrow,
    feedbackTitle: READER_FEEDBACK_SECTION_CONTENT.title,
    feedbackDescription: READER_FEEDBACK_SECTION_CONTENT.description,
    feedbackItems: READER_FEEDBACK_ITEMS.map((item) => ({
      id: item.id,
      imageUrl: "",
      alt: item.alt,
    })),
  },
  roadmapAndAudience: {
    roadmapEyebrow: ROADMAP_SECTION_CONTENT.eyebrow,
    roadmapTitle: ROADMAP_SECTION_CONTENT.title,
    roadmapDescription: ROADMAP_SECTION_CONTENT.description,
    roadmapStages: ROADMAP_STAGES.map((stage) => ({ ...stage })),
    curveBadgeLabel: ROADMAP_SECTION_CONTENT.curveBadgeLabel,
    curveHeading: ROADMAP_SECTION_CONTENT.curveHeading,
    curveDescription: ROADMAP_SECTION_CONTENT.curveDescription,
    curveTakeaway: ROADMAP_SECTION_CONTENT.curveTakeaway,
    routineEyebrow: DAILY_ROUTINE_SECTION_CONTENT.eyebrow,
    routineTitle: DAILY_ROUTINE_SECTION_CONTENT.title,
    routineDescription: DAILY_ROUTINE_SECTION_CONTENT.description,
    routineSlots: DAILY_ROUTINE_SLOTS.map((slot) => ({
      ...slot,
      activities: [...slot.activities],
    })),
    fiveMinutesLead: DAILY_ROUTINE_SECTION_CONTENT.fiveMinutesLead,
    fiveMinutesBody: DAILY_ROUTINE_SECTION_CONTENT.fiveMinutesBody,
    audienceEyebrow: AUDIENCE_SECTION_CONTENT.eyebrow,
    audienceTitle: AUDIENCE_SECTION_CONTENT.title,
    audienceGroups: TARGET_AUDIENCE_GROUPS.map((group) => ({ ...group })),
    notSuitableTitle: AUDIENCE_SECTION_CONTENT.notSuitableTitle,
    notSuitableReasons: [...AUDIENCE_SECTION_CONTENT.notSuitableReasons],
  },
  bookContentAndGifts: {
    chaptersEyebrow: BOOK_CHAPTERS_SECTION_CONTENT.eyebrow,
    chaptersTitle: BOOK_CHAPTERS_SECTION_CONTENT.title,
    chaptersDescription: BOOK_CHAPTERS_SECTION_CONTENT.description,
    chapters: BOOK_CHAPTERS.map((chapter) => ({ ...chapter })),
    previewEyebrow: CHAPTER_ONE_PREVIEW_CONTENT.eyebrow,
    previewTitle: CHAPTER_ONE_PREVIEW_CONTENT.title,
    previewDescription: CHAPTER_ONE_PREVIEW_CONTENT.description,
    previewChapterLabel: CHAPTER_ONE_PREVIEW_CONTENT.chapterLabel,
    previewChapterTitle: CHAPTER_ONE_PREVIEW_CONTENT.chapterTitle,
    previewIntroParagraphs: [...CHAPTER_ONE_PREVIEW_CONTENT.introParagraphs],
    previewHighlightsTitle: CHAPTER_ONE_PREVIEW_CONTENT.highlightsTitle,
    previewHighlightsList: [...CHAPTER_ONE_PREVIEW_CONTENT.highlightsList],
    previewSection11Title: CHAPTER_ONE_PREVIEW_CONTENT.section11Title,
    previewSection11Lead: CHAPTER_ONE_PREVIEW_CONTENT.section11Lead,
    previewSection11ListIntro: CHAPTER_ONE_PREVIEW_CONTENT.section11ListIntro,
    previewSection11Bullets: [...CHAPTER_ONE_PREVIEW_CONTENT.section11Bullets],
    previewSection11ClosingParagraphs: [
      ...CHAPTER_ONE_PREVIEW_CONTENT.section11ClosingParagraphs,
    ],
    previewGoalHeading: CHAPTER_ONE_PREVIEW_CONTENT.goalHeading,
    previewGoalIntro: CHAPTER_ONE_PREVIEW_CONTENT.goalIntro,
    previewGoalBullets: [...CHAPTER_ONE_PREVIEW_CONTENT.goalBullets],
    previewExpandLabel: CHAPTER_ONE_PREVIEW_CONTENT.expandLabel,
    previewSection12Title: CHAPTER_ONE_PREVIEW_CONTENT.section12Title,
    previewSection12Body: CHAPTER_ONE_PREVIEW_CONTENT.section12Body,
    previewFooterPrompt: CHAPTER_ONE_PREVIEW_CONTENT.footerPrompt,
    previewFooterCtaText: CHAPTER_ONE_PREVIEW_CONTENT.footerCtaText,
    previewFooterCtaHref: CHAPTER_ONE_PREVIEW_CONTENT.footerCtaHref,
    giftsEyebrow: BONUS_GIFTS_SECTION_CONTENT.eyebrow,
    giftsTitle: BONUS_GIFTS_SECTION_CONTENT.title,
    giftsDescription: BONUS_GIFTS_SECTION_CONTENT.description,
    gifts: BONUS_GIFTS.map((gift) => ({ ...gift })),
    bundleEyebrow: BUNDLE_OFFER_CONTENT.eyebrow,
    bundleIncludedItems: [...BUNDLE_OFFER_CONTENT.includedItems],
    bundleDisplayPrice: BUNDLE_OFFER_CONTENT.displayPrice,
    bundleDailyBreakdownNote: BUNDLE_OFFER_CONTENT.dailyBreakdownNote,
    bundleCtaText: BUNDLE_OFFER_CONTENT.ctaText,
    bundleCtaHref: BUNDLE_OFFER_CONTENT.ctaHref,
  },
  communityAndFinalCta: {
    communityPerks: [
      "Cùng bắt đầu và giữ nhịp học mỗi tuần",
      "Thực hành các bài tập trong sách cùng nhau",
      "Chia sẻ cách mình áp dụng, hỏi khi bị vướng",
      "Thấy người khác cũng đang kiên trì như mình",
    ],
    finalCtaTitle: FINAL_CTA_CONTENT.title,
    finalCtaDescription: FINAL_CTA_CONTENT.description,
    finalCtaQuoteText: FINAL_CTA_CONTENT.quoteText,
    finalCtaAuthorName: FINAL_CTA_CONTENT.authorName,
  },
};

export type PartialLandingContentConfig = {
  checkoutCourseSlug?: string;
  catalogDefaultFilter?: CatalogProductFilter;
  hero?: Partial<LandingContentConfig["hero"]>;
  painAndCauses?: Partial<LandingContentConfig["painAndCauses"]>;
  connectedSpeech?: Partial<LandingContentConfig["connectedSpeech"]>;
  authorAndFeedback?: Partial<LandingContentConfig["authorAndFeedback"]>;
  roadmapAndAudience?: Partial<LandingContentConfig["roadmapAndAudience"]>;
  bookContentAndGifts?: Partial<LandingContentConfig["bookContentAndGifts"]>;
  communityAndFinalCta?: Partial<LandingContentConfig["communityAndFinalCta"]>;
};

function mergeSectionWithDefaults<T extends Record<string, unknown>>(
  defaults: T,
  saved?: Partial<T> | null,
): T {
  const result: Record<string, unknown> = { ...defaults };
  if (!saved || typeof saved !== "object") {
    return result as T;
  }
  for (const [key, value] of Object.entries(saved)) {
    if (value !== undefined && value !== null) {
      result[key] = value;
    }
  }
  return result as T;
}

export function buildLegacyPreviewSections(
  book: Pick<
    LandingContentConfig["bookContentAndGifts"],
    | "previewSection11Title"
    | "previewSection11Lead"
    | "previewSection11ListIntro"
    | "previewSection11Bullets"
    | "previewSection11ClosingParagraphs"
    | "previewGoalHeading"
    | "previewGoalIntro"
    | "previewGoalBullets"
    | "previewExpandLabel"
    | "previewSection12Title"
    | "previewSection12Body"
  >,
): PreviewSectionItem[] {
  const sections: PreviewSectionItem[] = [];

  const hasSection11 =
    Boolean(book.previewSection11Title?.trim()) ||
    Boolean(book.previewSection11Lead?.trim()) ||
    (book.previewSection11Bullets || []).some((b) => b.trim()) ||
    (book.previewSection11ClosingParagraphs || []).some((p) => p.trim()) ||
    Boolean(book.previewGoalHeading?.trim()) ||
    (book.previewGoalBullets || []).some((g) => g.trim());

  if (hasSection11) {
    sections.push({
      id: "preview-sec-1-1",
      title: book.previewSection11Title || "",
      lead: book.previewSection11Lead || "",
      listIntro: book.previewSection11ListIntro || "",
      bullets: Array.isArray(book.previewSection11Bullets)
        ? [...book.previewSection11Bullets]
        : [],
      closingParagraphs: Array.isArray(book.previewSection11ClosingParagraphs)
        ? [...book.previewSection11ClosingParagraphs]
        : [],
      calloutHeading: book.previewGoalHeading || "",
      calloutIntro: book.previewGoalIntro || "",
      calloutBullets: Array.isArray(book.previewGoalBullets)
        ? [...book.previewGoalBullets]
        : [],
      isCollapsible: false,
      expandLabel: "",
    });
  }

  const hasSection12 =
    Boolean(book.previewSection12Title?.trim()) ||
    Boolean(book.previewSection12Body?.trim());

  if (hasSection12) {
    sections.push({
      id: "preview-sec-1-2",
      title: book.previewSection12Title || "",
      lead: book.previewSection12Body || "",
      listIntro: "",
      bullets: [],
      closingParagraphs: [],
      calloutHeading: "",
      calloutIntro: "",
      calloutBullets: [],
      isCollapsible: true,
      expandLabel: book.previewExpandLabel || "Đọc tiếp mục 1.2",
    });
  }

  return sections;
}

function normalizeBookContentAndGifts(
  defaults: LandingContentConfig["bookContentAndGifts"],
  saved?: Partial<LandingContentConfig["bookContentAndGifts"]> | null,
): LandingContentConfig["bookContentAndGifts"] {
  const merged = mergeSectionWithDefaults(defaults, saved);
  merged.chapters = (Array.isArray(merged.chapters) ? merged.chapters : []).map(
    (ch, idx) => ({
      id: typeof ch?.id === "string" && ch.id.trim() ? ch.id : `chapter-${idx + 1}`,
      chapterNumber:
        typeof ch?.chapterNumber === "string" && ch.chapterNumber.trim()
          ? ch.chapterNumber
          : String(idx + 1).padStart(2, "0"),
      title: typeof ch?.title === "string" ? ch.title : "",
      summary: typeof ch?.summary === "string" ? ch.summary : "",
      subItems: Array.isArray(ch?.subItems)
        ? ch.subItems.map((s) => String(s ?? ""))
        : [],
    }),
  );

  const savedPreviewSections = saved?.previewSections;
  merged.previewSections = Array.isArray(savedPreviewSections)
    ? savedPreviewSections.map((sec, idx) => ({
        id: typeof sec?.id === "string" && sec.id.trim() ? sec.id : `preview-sec-${idx + 1}`,
        title: typeof sec?.title === "string" ? sec.title : "",
        lead: typeof sec?.lead === "string" ? sec.lead : "",
        listIntro: typeof sec?.listIntro === "string" ? sec.listIntro : "",
        bullets: Array.isArray(sec?.bullets) ? sec.bullets.map((b) => String(b ?? "")) : [],
        closingParagraphs: Array.isArray(sec?.closingParagraphs)
          ? sec.closingParagraphs.map((p) => String(p ?? ""))
          : [],
        calloutHeading: typeof sec?.calloutHeading === "string" ? sec.calloutHeading : "",
        calloutIntro: typeof sec?.calloutIntro === "string" ? sec.calloutIntro : "",
        calloutBullets: Array.isArray(sec?.calloutBullets)
          ? sec.calloutBullets.map((b) => String(b ?? ""))
          : [],
        isCollapsible: Boolean(sec?.isCollapsible),
        expandLabel: typeof sec?.expandLabel === "string" ? sec.expandLabel : "",
      }))
    : buildLegacyPreviewSections(merged);

  return merged;
}

export function mergeLandingContent(
  saved: PartialLandingContentConfig | null | undefined,
): LandingContentConfig {
  if (!saved || typeof saved !== "object") {
    return {
      ...DEFAULT_LANDING_CONTENT,
      bookContentAndGifts: normalizeBookContentAndGifts(
        DEFAULT_LANDING_CONTENT.bookContentAndGifts,
        null,
      ),
    };
  }

  const rawFilter = String(saved.catalogDefaultFilter || "").toUpperCase();
  const catalogDefaultFilter: CatalogProductFilter =
    rawFilter === "ALL" || rawFilter === "EBOOK" || rawFilter === "COURSE"
      ? rawFilter
      : DEFAULT_LANDING_CONTENT.catalogDefaultFilter;

  return {
    checkoutCourseSlug:
      typeof saved.checkoutCourseSlug === "string"
        ? saved.checkoutCourseSlug.trim()
        : DEFAULT_LANDING_CONTENT.checkoutCourseSlug,
    catalogDefaultFilter,
    hero: mergeSectionWithDefaults(DEFAULT_LANDING_CONTENT.hero, saved.hero),
    painAndCauses: mergeSectionWithDefaults(
      DEFAULT_LANDING_CONTENT.painAndCauses,
      saved.painAndCauses,
    ),
    connectedSpeech: mergeSectionWithDefaults(
      DEFAULT_LANDING_CONTENT.connectedSpeech,
      saved.connectedSpeech,
    ),
    authorAndFeedback: mergeSectionWithDefaults(
      DEFAULT_LANDING_CONTENT.authorAndFeedback,
      saved.authorAndFeedback,
    ),
    roadmapAndAudience: mergeSectionWithDefaults(
      DEFAULT_LANDING_CONTENT.roadmapAndAudience,
      saved.roadmapAndAudience,
    ),
    bookContentAndGifts: normalizeBookContentAndGifts(
      DEFAULT_LANDING_CONTENT.bookContentAndGifts,
      saved.bookContentAndGifts,
    ),
    communityAndFinalCta: mergeSectionWithDefaults(
      DEFAULT_LANDING_CONTENT.communityAndFinalCta,
      saved.communityAndFinalCta,
    ),
  };
}
