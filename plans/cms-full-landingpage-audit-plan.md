# Báo Cáo Audit & Kế Hoạch Mở Rộng CMS Cho Toàn Bộ Landing Page (Giai Đoạn B)

> **Trạng thái:** Chỉ Audit & Lập Plan (CHƯA chỉnh sửa code cho Giai đoạn B)  
> **Phạm vi đối chiếu:** Trang chủ (`/`), Trang danh sách (`/ebook-khoa-hoc`), Trang chi tiết (`/ebook/[slug]`), Header/Footer trên `lingo-frontend` đối chiếu trực tiếp với `LandingContentEditor.vue`, `SettingsPage.vue`, `PolicyFaqPage.vue`, `CourseFormPage.vue` trên `lingo-cms` và `landing-content.defaults.ts` / `settings.service.ts` trên `lingo-api`.

---

## 1. Bảng Đối Chiếu Toàn Bộ Các Section Theo Thứ Tự Từ Trên Xuống Dưới

### 1.1. Khu vực dùng chung & Trang chủ (`/`)

| STT | Section / Thành phần (Thứ tự từ trên xuống) | File FE nguồn | Trạng thái CMS hiện tại | Chi tiết các phần còn thiếu / đang hardcode | Mức ưu tiên |
| :-: | --- | --- | --- | --- | :-: |
| 0 | **Header (Logo, Menu điều hướng, Nút CTA)** | `src/components/common/header/Header.tsx` | **Đang hardcode ở FE** *(một phần)* | Hotline & link CTA đã lấy từ CMS (`settings.hotline`, `checkoutCourseSlug`). Còn hardcode: 5 nhãn menu `NAV_ITEMS` và chữ nút CTA `"Nhận ebook ngay"`. | **Trung bình** *(riêng nút CTA nên mở sớm nếu đổi chiến dịch)* |
| 1 | **Thanh thông báo trên cùng (`announcement`)** | `src/components/common/BannerSlot.tsx` | **Đã sửa được đầy đủ trên CMS** | Sửa toàn bộ (tiêu đề, nút CTA, link, lịch chạy, bật/tắt) tại `Giao diện & Banner` → Tab 1 (`banner-announcement`). | — |
| 2 | **Hero chính (`hero`)** | `src/components/features/home/sections/HeroSection.tsx` | **Đã sửa được đầy đủ trên CMS** | Banner chính (`banner-hero-main`: badge, tiêu đề, mô tả, ảnh desktop/mobile, alt, CTA chính) + Tab 2 Nhóm 01 (`secondaryCtaText/Href`, `metaPills`, `bonusTags`, `featureHighlights`). Giá trên nút CTA chính tự đồng bộ từ DB sản phẩm chủ lực. | — |
| 3 | **Nỗi đau & 3 Nguyên nhân gốc rễ (`pain_causes`)** | `src/components/features/home/sections/PainAndCausesSection.tsx` | **Đã sửa được đầy đủ trên CMS** | Sửa đầy đủ tại Tab 2 → Nhóm 02 (`painEyebrow`, `painTitle`, `painPoints`, `painCallout*`, `causesEyebrow/Title/Description`, `causes`, `quoteText/Source`). | — |
| 4 | **Demo tiếng Anh thật (`connected_speech`)** | `src/components/features/home/sections/ConnectedSpeechDemoSection.tsx` | **Đã có field API/DB nhưng thiếu UI trên CMS** | Đã sửa được `eyebrow`, `title`, `description`, danh sách `examples`. **Thiếu 2 ô input trên CMS** dù đã có sẵn trong model: `textbookLabel` (`"SÁCH GIÁO KHOA"`) và `nativeSpokenLabel` (`"NGƯỜI BẢN XỨ NÓI"`). | **Trung bình** |
| 5 | **Tác giả & Phản hồi người đọc (`author_feedback`)** | `src/components/features/home/sections/AuthorAndFeedbackSection.tsx` | **Đã sửa được đầy đủ trên CMS** | Sửa đầy đủ tại Tab 2 → Nhóm 04 (tiểu sử tác giả, trích dẫn, hộp cơ sở khoa học, tải ảnh & alt tin nhắn phản hồi người đọc). | — |
| 6 | **Lộ trình 3 giai đoạn, Đường cong học tập, Một ngày bận rộn, Đối tượng (`roadmap_audience`)** | `src/components/features/home/sections/RoadmapAndAudienceSection.tsx` | **Đã có field API/DB nhưng thiếu UI trên CMS** *(nhỏ)* | Hầu hết đã sửa được tại Tab 2 → Nhóm 05. **Thiếu nhỏ:** checkbox bật/tắt `stage.isHighlighted` (màu nhấn bước lộ trình) và `curveAriaLabel` (đang hardcode ở `ROADMAP_SECTION_CONTENT`). | **Thấp** |
| 7a | **Mục lục 12 chương (`book_content_gifts` — phần 1)** | `src/components/features/home/sections/BookContentAndGiftsSection.tsx` | **Đã sửa được đầy đủ trên CMS** | Sửa đầy đủ `chaptersEyebrow`, `chaptersTitle`, `chaptersDescription`, danh sách 12 chương (thêm/sửa/xóa) tại Tab 2 → Nhóm 06. | — |
| 7b | **Đọc thử Chương 1 (`book_content_gifts` — phần 2)** | `src/components/features/home/sections/BookContentAndGiftsSection.tsx` | **Đã có field API/DB nhưng thiếu UI trên CMS** *(một số nhãn phụ)* | Sau Giai đoạn A đã sửa được `previewTitle`, `previewDescription`, `previewIntroParagraphs`, `previewHighlights*`, `previewSection11*`, `previewGoal*`, `previewSection12*`, `previewFooterCtaText`. **Vẫn còn 6 field đã có sẵn trong API/DB nhưng chưa có input trên CMS:** `previewEyebrow` (`"Đọc thử"`), `previewChapterLabel` (`"Chương 1"`), `previewChapterTitle` (`"Lời mở đầu"`), `previewExpandLabel` (`"Đọc tiếp mục 1.2"`), `previewFooterPrompt` (`"Đây mới chỉ là phần mở đầu..."`), `previewFooterCtaHref`. | **Cao** *(đặc biệt `previewFooterPrompt` & `previewChapterTitle` liên quan trực tiếp nội dung bán hàng / QC)* |
| 7c | **2 Quà tặng kèm & Thẻ Trọn bộ nhận được (`book_content_gifts` — phần 3)** | `src/components/features/home/sections/BookContentAndGiftsSection.tsx` | **Đã có field API/DB nhưng thiếu UI trên CMS** | Đã sửa được danh sách `gifts`, `bundleIncludedItems`, `bundleDisplayPrice`, `bundleDailyBreakdownNote`, `bundleCtaText/Href`. **Thiếu 4 ô input dù đã có sẵn trong model:** `giftsEyebrow` (`"Quà tặng kèm"`), `giftsTitle` (`"Hai món quà giúp bạn đi nhanh hơn..."`), `giftsDescription` (`"Cuốn sách cho bạn phương pháp..."`), `bundleEyebrow` (`"Trọn bộ nhận được"`). | **Cao** *(tiêu đề quà tặng & thẻ trọn bộ hay phải sửa khi đổi ưu đãi / duyệt QC)* |
| 8 | **Danh sách Ebook & Khóa học (`courses`)** | `src/components/features/home/sections/CoursesSection.tsx` & `CourseCard.tsx` | **Đang hardcode ở FE** *(tiêu đề & nhãn nút)* | Dữ liệu sản phẩm & `promoLabel` đã quản lý ở `Ebook & Khóa học`. Còn hardcode: tiêu đề section (`"Chọn Ebook & Khóa học phù hợp với bạn"`), dòng mô tả phụ `sectionSubtitle`, chữ nút thẻ (`"Xem chi tiết Ebook"` / `"Xem chi tiết khóa học"`), nút `"Xem tất cả..."`. | **Trung bình** |
| 9 | **Banner sau khóa học (`home_after_courses`)** | `src/components/common/BannerSlot.tsx` | **Đã sửa được đầy đủ trên CMS** | Quản lý đầy đủ tại Tab 1 (`banner-after-courses`, hiện đang tắt). | — |
| 10 | **Mua Ebook & Khóa học chỉ 3 bước (`how_to_buy`)** | `src/components/features/home/sections/HowToBuySection.tsx` & `how-to-buy.data.ts` | **Đang hardcode ở FE** | **100% hardcode:** Tiêu đề (`"Mua Ebook & Khóa học chỉ 3 bước"`), phụ đề (`"Không đăng ký, không mật khẩu. Khoảng 3 phút..."`) và toàn bộ 3 thẻ `PURCHASE_STEPS` (kể cả thông tin `"hiệu lực 10 phút"`, `"1–5 phút"`). | **Cao** *(liên quan trực tiếp quy trình thanh toán, cam kết thời gian giao tài liệu & duyệt QC)* |
| 11 | **Cộng đồng cùng học (`community`)** | `src/components/features/home/sections/CommunitySection.tsx` | **Đang hardcode ở FE** *(một phần)* | Badge/title/subtitle/CTA/ảnh chính lớn sửa ở `banner-community`; `communityPerks` sửa ở Tab 2 Nhóm 06; `community_members` sửa ở Tab 1 Mục 3. **Còn hardcode:** dòng cam kết khóa link dưới CTA (`"Link tham gia cộng đồng sẽ hiển thị ngay sau khi hoàn tất thanh toán..."`), 2 ảnh nhỏ cột phải (`COMMUNITY_IMAGES[1..2]`), hậu tố `"thành viên đang tham gia"`. | **Cao** *(2 ảnh cộng đồng & câu cam kết giao link sau thanh toán)* |
| 12 | **Hỏi đáp & Chính sách (`faq`)** | `src/components/features/home/sections/FaqSection.tsx` | **Đang hardcode ở FE** *(khối tiêu đề trái)* | Danh sách câu hỏi/trả lời `faqs_list` đã sửa được tại menu `Chính sách & Hỏi đáp`. **Còn hardcode & cần lưu ý:** tiêu đề (`"Câu hỏi thường gặp & Chính sách"`), phụ đề (`"Đọc trước khi mua để yên tâm. Còn thắc mắc? Gửi yêu cầu bên dưới, chúng tôi gọi lại cho bạn."` — **đang lệch thực tế vì đã bỏ form tư vấn bên dưới!**), và danh sách `POLICY_LINKS` (hiện đang thiếu link `/chinh-sach-hoan-tien` so với Footer). | **Cao** *(phụ đề đang nhắc "Gửi yêu cầu bên dưới" không khớp UI thực tế — rất dễ bị QC đánh giá sai lệch!)* |
| 13 | **CTA cuối trang & Thông tin liên hệ (`consultation`)** | `src/components/features/home/sections/ConsultationSection.tsx` | **Đã sửa được đầy đủ trên CMS** | Tiêu đề, mô tả, trích dẫn, tên tác giả sửa ở Tab 2 Nhóm 06; Hotline/Email/Giờ làm việc sửa ở Tab 1 Mục 3; thẻ Trọn bộ đồng bộ từ `bookContentAndGifts` (riêng `bundleEyebrow` đã liệt kê ở mục 7c). | — |
| 14 | **Footer (Chân trang)** | `src/components/common/footer/Footer.tsx` | **Đã sửa được đầy đủ trên CMS** *(trừ nhãn tĩnh)* | Logo, Hotline, Email, Giờ làm việc, Fanpage, YouTube/TikTok đã sửa được ở `SettingsPage.vue`. Chỉ còn nhãn tĩnh: danh sách 5 link chính sách, dòng `"Kết nối với {siteName}"`, copyright `"© 2026 {siteName}. All rights reserved."`. | **Thấp** |

---

### 1.2. Trang danh sách (`/ebook-khoa-hoc`) & Trang chi tiết (`/ebook/[slug]`)

| STT | Trang / Khối nội dung | File FE nguồn | Trạng thái CMS hiện tại | Chi tiết các phần còn thiếu / đang hardcode | Mức ưu tiên |
| :-: | --- | --- | --- | --- | :-: |
| 15 | **Trang `/ebook-khoa-hoc` (Breadcrumb, H1, Mô tả, Danh sách)** | `src/app/(pages)/ebook-khoa-hoc/page.tsx`, `CoursesSection.tsx` | **Đang hardcode ở FE** *(tiêu đề & metadata SEO)* | Metadata SEO (`title`, `description` của trang `/ebook-khoa-hoc`) và tiêu đề H1 `"Tất cả Ebook & Khóa học"` đang hardcode trong code. | **Trung bình** |
| 16 | **Trang `/ebook/[slug]` — Hero & Ảnh/Video** | `src/components/features/course-detail/sections/CourseHeroSection.tsx` | **Đã sửa được đầy đủ trên CMS** | Lấy động từ `Ebook & Khóa học` (`title`, `description`, `categoryName`, `typeBadge`, `curriculum.summary`, `duration`, `image`, `videoUrl`). Chỉ còn fallback text video mặc định. | — |
| 17 | **Trang `/ebook/[slug]` — Thẻ giá & Nút Mua ngay (`CoursePurchaseSection`)** | `src/components/features/course-detail/sections/CoursePurchaseSection.tsx` | **Đang hardcode ở FE** *(quyền lợi & nhãn CTA)* | Giá bán, giá gốc, `promoLabel`, Hotline đã đồng bộ từ CMS/DB. **Còn hardcode:** 4 dòng quyền lợi `PURCHASE_PERKS` (*"Mua một lần, học trọn đời"*, *"Không cần tạo tài khoản"*, *"Nhận link qua email sau 1–5 phút"*, *"Xem trên điện thoại, máy tính"*), nút `"Mua Ebook ngay"` / `"Mua khóa học"`, chú thích QR `"Chuyển khoản qua mã QR ngân hàng"`, câu `"Cần tư vấn trước khi mua?"`. | **Cao** *(nằm ngay trên hộp chuyển đổi chính & cam kết giao hàng)* |
| 18 | **Trang `/ebook/[slug]` — Nội dung chi tiết Ebook (`EbookLandingDetailContent`)** | `src/components/features/course-detail/sections/EbookLandingDetailContent.tsx` | **Đang hardcode ở FE** *(một số tiêu đề & box email)* | Phần lớn đồng bộ từ `landing_content`. **Còn hardcode:** tiêu đề `"Bạn nhận được gì từ Ebook này?"`, hộp thông báo giao tài liệu (`"Thanh toán VietQR xong, hệ thống tự động gửi link tải trọn bộ Ebook + 2 Quà tặng + link Cộng đồng cùng học qua email trong 1–5 phút."`). Ngoài ra hộp Đọc thử Chương 1 ở đây hiện chỉ render `previewIntroParagraphs` + `previewHighlightsList` (chưa hiển thị Mục 1.1 & Đích đến nếu khách muốn xem đủ). | **Cao** |
| 19 | **Trang `/ebook/[slug]` — Khối nhận tài liệu qua email (Khóa học thường)** | `src/components/features/course-detail/sections/CourseEmailDeliverySection.tsx` | **Đang hardcode ở FE** | 100% hardcode tiêu đề, phụ đề (`"1–3 phút"` — đang hơi lệch với `"1–5 phút"` ở chỗ khác!) và 4 thẻ quyền lợi email. | **Trung bình** *(nên đồng bộ thời gian 1–5 phút & cho sửa chung 1 chỗ)* |
| 20 | **Trang `/ebook/[slug]` — FAQ sản phẩm & Banner cuối** | `CourseFaqSection.tsx`, `BannerSlot.tsx` | **Đã sửa được đầy đủ trên CMS** | Câu hỏi/trả lời lấy từ `course.faqs` (fallback `faqs_list` trên CMS); Banner cuối lấy từ `banner-detail-1000`. Chỉ còn tiêu đề `"Câu hỏi về Ebook này"` / `"Câu hỏi về khóa này"` hardcode. | **Thấp** |

---

## 2. Phân Loại Mức Độ Ưu Tiên

### Ưu tiên CAO (Ảnh hưởng trực tiếp duyệt quảng cáo, tỷ lệ chuyển đổi, cam kết thanh toán/giao hàng)
1. **10 field đã có sẵn trong API/DB nhưng thiếu UI ở `LandingContentEditor.vue` (Nhóm 06):**
   - `previewEyebrow`, `previewChapterLabel`, `previewChapterTitle`, `previewExpandLabel`, `previewFooterPrompt`, `previewFooterCtaHref`
   - `giftsEyebrow`, `giftsTitle`, `giftsDescription`, `bundleEyebrow`
2. **Sửa ngay & mở CMS cho khối Tiêu đề / Phụ đề `FaqSection`** (hiện phụ đề đang ghi `"Gửi yêu cầu bên dưới, chúng tôi gọi lại cho bạn"` dù không còn form tư vấn, đồng thời thiếu link `/chinh-sach-hoan-tien`).
3. **Mở CMS cho `HowToBuySection` (3 bước mua hàng)** — tiêu đề, phụ đề và 3 bước (quy trình QR, thời gian 1–5 phút).
4. **Mở CMS cho `CoursePurchaseSection` (4 dòng quyền lợi mua hàng + chú thích QR + nhãn nút CTA)** và hộp thông báo giao email trên `EbookLandingDetailContent`.
5. **Mở CMS cho 2 ảnh phụ + dòng lưu ý mở khóa link của `CommunitySection`.**

### Ưu tiên TRUNG BÌNH (Thay đổi theo chiến dịch / tối ưu câu chữ)
- 2 nhãn bảng so sánh `connectedSpeech.textbookLabel` & `connectedSpeech.nativeSpokenLabel` (đã có sẵn trong API/DB, chỉ cần thêm 2 ô input).
- Tiêu đề/mô tả của `CoursesSection` và metadata SEO của `/ebook-khoa-hoc`.
- Chữ nút CTA trên `Header` (`"Nhận ebook ngay"`).
- Khối `CourseEmailDeliverySection` (dành cho khóa học thường khi mở bán khóa video sau này).

### Ưu tiên THẤP (Cố định thương hiệu / ít thay đổi)
- Checkbox `stage.isHighlighted` & `curveAriaLabel` ở khối Lộ trình.
- Tiêu đề tĩnh `"Câu hỏi về Ebook này"` trên trang chi tiết.
- Nhãn điều hướng tĩnh trên Header (`NAV_ITEMS`) và dòng copyright / `"Kết nối với EngNest"` ở Footer.

---

## 3. Đề Xuất Lộ Trình Triển Khai Theo Từng Đợt

### Đợt 1 — Quick Wins (Chỉ sửa `lingo-cms`, KHÔNG đổi DB/API, rủi ro gần như = 0)
- **Phạm vi:** Mở đầy đủ **12 ô input đã có sẵn trong API/DB** nhưng đang bị ẩn trên `LandingContentEditor.vue`:
  - Nhóm 03 (`connectedSpeech`): thêm `textbookLabel`, `nativeSpokenLabel`.
  - Nhóm 05 (`roadmapAndAudience`): thêm checkbox `isHighlighted` cho từng giai đoạn lộ trình.
  - Nhóm 06 (`bookContentAndGifts`): thêm `previewEyebrow`, `previewChapterLabel`, `previewChapterTitle`, `previewExpandLabel`, `previewFooterPrompt`, `previewFooterCtaHref`, `giftsEyebrow`, `giftsTitle`, `giftsDescription`, `bundleEyebrow`.
- **Thời gian ước tính:** Nhanh (~1 lượt triển khai, không cần restart/migrate DB).

### Đợt 2 — Mở CMS cho các khối chuyển đổi & chuẩn QC (Đồng bộ `lingo-api` + `lingo-cms` + `lingo-frontend`)
- **Phạm vi:** Bổ sung nhánh cấu hình mới trong `settings.landing_content` (JSON — **không cần đổi schema bảng SQL**) cho:
  1. `howToBuy`: tiêu đề, phụ đề, danh sách 3 bước mua hàng (`HowToBuySection.tsx`).
  2. `faqHeader`: tiêu đề, phụ đề khối Hỏi đáp (`FaqSection.tsx` — xử lý triệt để câu `"Gửi yêu cầu bên dưới"` và bổ sung link `/chinh-sach-hoan-tien`).
  3. `communityAndFinalCta`: thêm `communitySideImages` (2 ảnh phụ tải từ laptop/R2 giống ảnh phản hồi) + `communityLockNote` (dòng chú thích mở khóa sau thanh toán).
  4. `productDetailCopy`: 4 dòng quyền lợi `purchasePerks`, chú thích QR, hộp giao email trên `/ebook/[slug]` (đồng bộ chuẩn `1–5 phút` trên toàn site), và tùy chọn hiển thị đủ Mục 1.1 trong khung Đọc thử của `/ebook/[slug]`.
- **Giá trị:** Khách chủ động 100% sửa mọi câu chữ liên quan cam kết giao hàng, quy trình thanh toán, ảnh cộng đồng và câu chữ duyệt quảng cáo ngay trên CMS.

### Đợt 3 — Mở rộng tùy chọn cho chiến dịch dài hạn (Khi mở bán thêm nhiều Khóa học video)
- **Phạm vi:**
  - Mở chỉnh sửa tiêu đề/mô tả `CoursesSection`, chữ nút CTA Header (`"Nhận ebook ngay"`), metadata SEO trang `/ebook-khoa-hoc`, và nội dung `CourseEmailDeliverySection`.
  - Giữ các nhãn điều hướng cố định (`NAV_ITEMS`, Footer copyright) trong code để tránh thao tác nhầm làm hỏng cấu trúc điều hướng.
