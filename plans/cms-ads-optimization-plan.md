# Kế Hoạch Triển Khai: Nâng Cấp CMS & Tối Ưu Landing Page Duyệt Quảng Cáo (API – CMS – FE)

> **Trạng thái:** Chờ duyệt (Plan-First — chưa chỉnh sửa code/schema/config)  
> **Phạm vi:** 3 repository đồng bộ `lingo-api` (NestJS + PostgreSQL `pg`), `lingo-cms` (Vue 3 + Vite), `lingo-frontend` (Next.js 16)  
> **Mục tiêu:** 4 hạng mục tối ưu vận hành CMS & tuân thủ chính sách duyệt quảng cáo Google Ads / Meta Ads trên `https://www.tienganhtainha.com`.

---

## 1. Kết Quả Audit Hiện Trạng (3 Repo)

### 1.1. Kiến trúc lưu trữ & Validation hiện tại (`lingo-api`)
- **Database Engine:** PostgreSQL kết nối trực tiếp bằng thư viện `pg` (`d:\Project-WowUp\lingo-api\src\core\database\database.service.ts`), **không dùng Prisma hay TypeORM**. Schema tự động bổ sung cột an toàn trong `OnModuleInit` bằng `ALTER TABLE ... ADD COLUMN IF NOT EXISTS ...`.
- **Validation Framework:** NestJS `ValidationPipe` cấu hình toàn cục tại `d:\Project-WowUp\lingo-api\src\main.ts` (dòng 63–69):
  ```ts
  new ValidationPipe({
    whitelist: false, // Không tự strip thuộc tính hợp lệ
    transform: true,
    transformOptions: { enableImplicitConversion: true },
  })
  ```
- **Luồng lưu Nội dung Landing Page (`Đọc thử Chương 1`):**
  - **DB Table / Column:** Bảng `settings` (`key = 'landing_content'`, cột `value TEXT` lưu chuỗi JSON `LandingContentConfig`; `key = 'faqs_list'`, cột `value TEXT` lưu chuỗi JSON `LandingFaqItem[]`).
  - **Endpoints:**
    - `GET /api/settings/public` → `SettingsController.getPublicSettings()` (Public cho FE).
    - `GET /api/admin/settings` (hoặc `/api/settings/all`) → `SettingsController.getAllSettings()` (Admin JWT).
    - `PUT /api/admin/settings` → `SettingsController.updateSettings()` (Admin JWT, `groupMap` cho phép key `landing_content`, `faqs_list` lưu dạng `JSON.stringify`).
- **Luồng lưu Sản phẩm / Giá bán (`Ebook & Khóa học`):**
  - **DB Table / Column:** Bảng `courses` (`price INT`, `original_price INT`, `discount_percent INT`, `tag_badge VARCHAR(255)`, `curriculum JSONB`, `benefits JSONB`...). Hiện **chưa có cột `promo_label`**.
  - **Endpoints:**
    - `GET /api/courses` & `GET /api/courses/:slug` → `CoursesController.getAll()` / `getBySlug()` (tự phân tách Public vs Admin JWT để ẩn `resource_link`, `realRevenue`, `buyersCount`, `bankInfo`).
    - `POST /api/courses` & `PUT /api/courses/:id` → `CoursesController.createCourse()` / `updateCourse()` (Admin JWT, nhận `@Body() data: any` và sanitize qua `SecurityUtil`).

---

### 1.2. Audit chi tiết 4 hạng mục

#### Hạng mục 1 — Đọc thử Chương 1 (Mục 1.1 & Khối Đích đến)
> **Phát hiện quan trọng:** Toàn bộ các field cho **Mục 1.1** (`previewSection11*`) và **Khối Đích đến** (`previewGoal*`) **đã tồn tại sẵn** trong data model của cả 3 repo và FE đã render từ API, nhưng **CMS (`LandingContentEditor.vue`) chưa có UI input** cho các field này!

| Repo | Đường dẫn file | Hiện trạng |
| --- | --- | --- |
| `lingo-api` | `src/modules/settings/landing-content.defaults.ts` (L161–168, L662–683, L758–806) | Đã định nghĩa `previewSection11Title`, `previewSection11Lead`, `previewSection11ListIntro`, `previewSection11Bullets`, `previewSection11ClosingParagraphs`, `previewGoalHeading`, `previewGoalIntro`, `previewGoalBullets`. Dòng **682** đang để mặc định `"hiểu mọi thứ bạn nghe mà không cần phụ đề."`. Hàm `mergeLandingContent` merge nông (`{ ...DEFAULT, ...saved }`) — cần bảo vệ thêm trường hợp giá trị `null` từ DB cũ. |
| `lingo-cms` | `src/modules/settings/types/landing-content.types.ts` (L161–168) | Đã khai báo đầy đủ 8 field trên trong interface `LandingContentConfig['bookContentAndGifts']`. |
| `lingo-cms` | `src/modules/settings/data/landing-content.defaults.ts` (L475–496, L571–599) | Đã có dữ liệu mặc định cho cả 8 field. Dòng **495** đang chứa `"hiểu mọi thứ bạn nghe mà không cần phụ đề."`. |
| `lingo-cms` | `src/modules/settings/components/LandingContentEditor.vue` (L1446–1515) | **Thiếu hoàn toàn UI nhập liệu** cho Mục 1.1 (`previewSection11*`), Đích đến (`previewGoal*`) và cả cụm `Trong chương này bạn sẽ biết` (`previewHighlights*`). Giữa `Đoạn mở đầu Chương 1` (L1493) và `Mục 1.2` (L1495) bị bỏ trống. |
| `lingo-cms` | `src/modules/settings/pages/SettingsPage.vue` (L307–329) | Đã gọi `mergeLandingContent(form.value.landing_content)` khi load và gửi toàn bộ `form.value` qua `PUT /api/admin/settings` khi lưu. |
| `lingo-frontend` | `src/components/features/home/sections/BookContentAndGiftsSection.tsx` (L148–186) | **Đã render từ `content` (API)** cho cả Mục 1.1 và `previewGoal*`, nhưng chưa ẩn thẻ `<h4>`/`<h5>`/`<p>`/`<ul>` khi Admin chủ động xóa trắng nội dung và đang dùng `key={bullet}` (dễ cảnh báo duplicate key nếu nhập trùng dòng). |
| `lingo-frontend` | `src/components/features/home/data/landing-content.data.ts` (L669–690, L902–911) | Fallback mặc định dòng **689** đang chứa `"hiểu mọi thứ bạn nghe mà không cần phụ đề."`. |
| `lingo-frontend` | `src/components/features/course-detail/sections/EbookLandingDetailContent.tsx` (L181–225) | Trên `/ebook/[slug]`, khung đọc thử thu gọn hiện chỉ render `previewIntroParagraphs` + `previewHighlightsList` (không lặp lại Mục 1.1/1.2). |

> **Phát hiện bổ sung chuẩn duyệt QC (FAQ #5):**  
> Cụm từ khẳng định tuyệt đối `"hiểu mọi thứ bạn nghe mà không cần phụ đề"` **cũng xuất hiện ở Câu hỏi thường gặp số 5** (*"Mình có bắt buộc phải nói giọng Mỹ không?"*) tại:
> - `lingo-api/src/modules/settings/landing-content.defaults.ts` (L219)
> - `lingo-cms/src/modules/settings/data/landing-content.defaults.ts` (L32)
> - `lingo-frontend/src/components/features/home/data/faq.data.ts` (L40)  
> **Đề xuất:** Cập nhật đồng bộ sang `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề"` ở cả Mục 1.1 và FAQ #5 để tránh bị hệ thống duyệt quảng cáo gắn cờ ở phần FAQ.

---

#### Hạng mục 2 — Hiển thị giá ưu đãi (`promoLabel`)
| Repo | Đường dẫn file | Hiện trạng |
| --- | --- | --- |
| `lingo-api` | `seed.sql` (L20–55), `src/modules/courses/dto/create-course.dto.ts` (L24–35), `src/modules/courses/courses.service.ts` (L57–102, L701–819, L878–946, L1027–1195, L1391–1483) | Bảng `courses` chỉ có `price`, `original_price`, `discount_percent`; **chưa có cột `promo_label`** và DTO trả về chưa có `promoLabel`. |
| `lingo-cms` | `src/modules/courses/types/course.types.ts` (L57–147), `src/modules/courses/api/course.api.ts` (L9–67), `src/modules/courses/pages/CourseFormPage.vue` (L180–214, L1031–1049, L1303–1355, L1450–1458) | Mục `2. Giá bán` chỉ có 2 ô: `Giá bán (đ)` và `Giá gốc – gạch ngang (đ)`. Chưa có ô `Nhãn ưu đãi giá`. |
| `lingo-frontend` | `src/components/features/home/data/courses.data.ts` (L33–52, L76–78), `src/components/features/course-detail/types/index.ts` (L38–69) | Interface `Course` và `CourseDetail` chưa có `promoLabel?: string`. Hàm `formatCurrencyVND` hiện format hậu tố `đ` (vd `199.000đ`). |
| `lingo-frontend` | `src/components/features/home/components/CourseCard.tsx` (L88–98) | Đang render ngang `199.000đ` kế bên `699.000đ` gạch ngang, **không có nhãn ngữ cảnh** (`Ưu đãi ra mắt:` / `Giá gốc`). |
| `lingo-frontend` | `src/components/features/course-detail/sections/CoursePurchaseSection.tsx` (L42–53 desktop, L94–101 mobile) | Cả sidebar desktop và thanh sticky mobile đều đang hiển thị giá trần `199.000đ` + giá gạch ngang `699.000đ`, **chưa có nhãn `Ưu đãi ra mắt:` và `(Giá gốc ...)`**. |
| `lingo-frontend` | `src/components/features/checkout/DirectCheckoutFlow.tsx` (L344–359) | Trang Checkout đã có nhãn tường minh `Giá gốc` / `Thanh toán` (đạt chuẩn, không cần thay đổi cấu trúc). |

---

#### Hạng mục 3 — Audit lỗi chính tả `"Promt"` → `"Prompt"`
- Đã quét toàn bộ file mã nguồn, seed, config, JSON, SQL trên cả 3 repo (`lingo-api`, `lingo-cms`, `lingo-frontend`) với regex `promt` (case-insensitive):
  - `lingo-api`: **0 kết quả**
  - `lingo-cms`: **0 kết quả**
  - `lingo-frontend`: **0 kết quả**
- Tất cả dữ liệu mặc định trong code (`landing-content.defaults.ts`, `landing-content.data.ts`) đều đã viết đúng `"Prompt"`.
- **Kết luận:** Chuỗi `"Ebook PDF + Promt luyện nói..."` đang nằm **100% trong dữ liệu thật ở PostgreSQL Production** (do nhập liệu qua CMS). Các vị trí bảng/cột và ô CMS tương ứng được liệt kê chi tiết tại **Mục 3.3** bên dưới.

---

#### Hạng mục 4 — Bộ lọc sản phẩm (`Tất cả | Ebook | Khóa học`)
| Repo | Đường dẫn file | Hiện trạng |
| --- | --- | --- |
| `lingo-frontend` | `src/components/features/home/sections/CoursesSection.tsx` (L33–40, L59–139, L176–242) | Dùng chung cho cả Trang chủ (`/`, gọi từ `src/app/page.tsx:143`) và trang danh sách (`/ebook-khoa-hoc`, gọi từ `src/app/(pages)/ebook-khoa-hoc/page.tsx:48`). Hiện đang render cứng đủ 3 tab `Tất cả \| Ebook \| Khóa học` kể cả khi `courseCount === 0`. Ngoài ra thanh lọc danh mục phụ (`scopedCategories`, L219–242) cũng chưa ẩn các danh mục có 0 sản phẩm. |

---

## 2. Data Contract Đồng Bộ (API ↔ CMS ↔ FE)

### 2.1. Hạng mục 1 — `settings.landing_content.bookContentAndGifts` (JSON trong `settings.value`)
> Sử dụng **camelCase** thống nhất 100% giữa API JSON, CMS Form Model và FE Interface (khớp chuẩn hiện hữu, không phát sinh key mới gây lệch).

| Key (`bookContentAndGifts.*`) | Kiểu dữ liệu | Ý nghĩa trên CMS & FE | Mặc định / Fallback chuẩn QC |
| --- | --- | --- | --- |
| `previewHighlightsTitle` | `string` | Tiêu đề hộp tóm tắt đầu chương *(bổ sung tuỳ chọn chỉnh sửa gọn trong cùng khối)* | `"Trong chương này bạn sẽ biết"` |
| `previewHighlightsList` | `string[]` | Danh sách ý chính đầu chương | 5 dòng mặc định hiện tại |
| `previewSection11Title` | `string` | **Tiêu đề Mục 1.1** | `"1.1 Cuốn sách này sẽ giúp bạn đạt được điều gì?"` |
| `previewSection11Lead` | `string` | **Đoạn dẫn Mục 1.1** | `"Đây không phải là một cuốn sách thông thường..."` |
| `previewSection11ListIntro` | `string` | **Câu mở danh sách kỹ thuật Mục 1.1** | `"Bạn sẽ học được những kỹ thuật cụ thể để:"` |
| `previewSection11Bullets` | `string[]` | **Danh sách gạch đầu dòng kỹ thuật Mục 1.1** | 4 gạch đầu dòng mặc định |
| `previewSection11ClosingParagraphs` | `string[]` | **Các đoạn kết Mục 1.1** | 2 đoạn văn mặc định |
| `previewGoalHeading` | `string` | **Tiêu đề khối Đích đến (cuối Mục 1.1)** | `"Đích đến của cuốn sách này"` |
| `previewGoalIntro` | `string` | **Đoạn dẫn khối Đích đến** | `"Một số người muốn nói giống hệt người bản xứ..."` |
| `previewGoalBullets` | `string[]` | **Danh sách gạch đầu dòng Đích đến** | 3 dòng — dòng 3 sửa thành: **`"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề."`** |

### 2.2. Hạng mục 2 — `courses.promo_label` ↔ `promoLabel`
| Tầng | Tên trường | Kiểu dữ liệu | Giá trị mặc định / Quy tắc chuẩn hóa |
| --- | --- | --- | --- |
| **PostgreSQL (`courses`)** | `promo_label` | `VARCHAR(120) NULL` | `NULL` cho bản ghi cũ; lưu chuỗi đã `trim()` (tối đa 120 ký tự) hoặc `NULL` nếu rỗng. |
| **API Request (`POST/PUT /api/courses`)** | `promoLabel` *(hỗ trợ cả alias `promo_label`)* | `string \| null \| undefined` | Optional (`@IsOptional() @IsString()` trong `CreateCourseDto`). Sanitize qua `SecurityUtil.sanitizeText(...)`. Nếu không gửi key (`undefined`) khi `PUT`, giữ nguyên giá trị DB hiện tại. |
| **API Response (`GET /api/courses`, `GET /api/courses/:slug`)** | `promoLabel` | `string` | Trả `(row.promo_label ?? '').trim() \|\| 'Ưu đãi ra mắt:'`. Luôn có giá trị hợp lệ trên cả Public & Admin API. |
| **CMS Form (`CourseFormPage.vue`)** | `form.promoLabel` | `string` | Khi tạo mới: mặc định `"Ưu đãi ra mắt:"`. Khi sửa: nạp từ `data.promoLabel \|\| "Ưu đãi ra mắt:"`. Gửi `promoLabel` trong payload `POST/PUT`. |
| **FE Interface (`Course`, `CourseDetail`)** | `promoLabel?: string` | `string \| undefined` | Qua helper `formatPromoLabel(course.promoLabel)`: fallback `"Ưu đãi ra mắt:"`, tự chuẩn hóa **đúng 1 dấu `:` ở cuối** (nếu Admin nhập `"Ưu đãi tháng 12"` → hiển thị `"Ưu đãi tháng 12:"`; nếu đã nhập `"Ưu đãi ra mắt:"` → không bị lặp `::`). |

### 2.3. Kiểm soát Stripping / Validation
- `lingo-api/src/main.ts` đang dùng `ValidationPipe({ whitelist: false, transform: true })`, nên không strip field mới.
- `CoursesController` nhận `@Body() data: any` và `CoursesService` map tường minh từng cột SQL; ta cập nhật đầy đủ `CreateCourseDto`, câu `SELECT` (cả nhánh Public và Admin), câu `INSERT`, câu `UPDATE`, và `mapToDto()` để không bị rơi `promoLabel` ở bất kỳ đường đi nào.
- `SettingsController` nhận `@Body() body: Record<string, any>` và `SettingsService.updateSettings()` lưu nguyên object `landing_content` thành JSON — không strip bất kỳ sub-key nào của `bookContentAndGifts`.

---

## 3. Kế Hoạch Migration & Cập Nhật Dữ Liệu DB

### 3.1. Bảng `courses` — Thêm cột `promo_label` (Zero-Downtime Auto-Migration)
- **Cơ chế:** Không cần chạy tool migration rời. Bổ sung hàm `ensurePromoLabelColumn()` trong `CoursesService.onModuleInit()` (giống hệt `ensureProductTypeColumn()` hiện có):
  ```sql
  ALTER TABLE courses ADD COLUMN IF NOT EXISTS promo_label VARCHAR(120);
  ```
- Cập nhật đồng bộ `d:\Project-WowUp\lingo-api\seed.sql` thêm dòng `promo_label VARCHAR(120),` cho môi trường cài mới.
- **Backfill:** **Không bắt buộc backfill.** Bản ghi cũ có `promo_label = NULL` sẽ tự nhận giá trị `"Ưu đãi ra mắt:"` ở API `mapToDto()`, CMS form và FE fallback. Khi Admin mở sửa và bấm Lưu, DB sẽ lưu giá trị thực tế.

### 3.2. Bảng `settings` — Dữ liệu `landing_content` & `faqs_list` đang có trên Production
- **Cơ chế lưu:** `landing_content` và `faqs_list` đã lưu dạng JSON text trong bảng `settings`. **Không cần thay đổi cấu trúc bảng.**
- **Bảo toàn dữ liệu cũ khi Admin mở CMS bấm Lưu lần đầu:**
  - Nếu bản ghi `landing_content` trong DB chưa có các field `previewSection11*` hoặc `previewGoal*` (hoặc có giá trị `null`), hàm `mergeLandingContent()` ở cả `lingo-api` và `lingo-cms` sẽ tự điền giá trị mặc định (đã cập nhật câu chuẩn QC `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề."`) trước khi hiển thị lên form CMS. Nhờ đó Admin **không bao giờ gặp ô trống và không bị ghi đè rỗng** khi bấm Lưu.
- **Lưu ý quan trọng với dữ liệu Production đã từng bấm Lưu trước đây:**
  - Nếu trên Production bảng `settings` **đã từng lưu** `landing_content` / `faqs_list`, JSON trong DB hiện đang chứa nguyên câu cũ `"hiểu mọi thứ bạn nghe mà không cần phụ đề."`. Vì `mergeLandingContent()` ưu tiên dữ liệu DB đang lưu, việc sửa file default trong code sẽ **chưa tự đổi** chuỗi cũ đã nằm trong PostgreSQL Production!
  - **2 cách xử lý (chọn 1 khi triển khai — đề xuất dùng Cách A trực tiếp trên CMS hoặc chạy SQL Cách B):**
    - **Cách A (Thủ công trực quan trên CMS sau khi deploy):** Vào CMS → `Giao diện & Banner` → Tab `Nội dung Trang chủ` → Nhóm `06. 12 Chương, Đọc thử...` → sửa dòng bullet trong `Đích đến của cuốn sách này` và bấm `Lưu thay đổi`; sau đó vào `Chính sách & Hỏi đáp` sửa câu FAQ #5 nếu đang có cụm từ cũ.
    - **Cách B (SQL 1 lần an toàn trên PostgreSQL Production):**
      ```sql
      BEGIN;
      -- Kiểm tra trước khi sửa
      SELECT key FROM settings
      WHERE key IN ('landing_content', 'faqs_list')
        AND value ILIKE '%hiểu mọi thứ bạn nghe mà không cần phụ đề%';

      -- Thay đúng cụm từ chuẩn QC
      UPDATE settings
      SET value = REPLACE(
            value,
            'hiểu mọi thứ bạn nghe mà không cần phụ đề',
            'hiểu phần lớn nội dung bạn nghe mà không cần phụ đề'
          ),
          updated_at = NOW()
      WHERE key IN ('landing_content', 'faqs_list')
        AND value LIKE '%hiểu mọi thứ bạn nghe mà không cần phụ đề%';
      COMMIT;
      ```

### 3.3. Dữ liệu thật chứa lỗi chính tả `"Promt"` → `"Prompt"` trên Production
Vì từ khóa `promt` không có trong code của 3 repo, chuỗi `"Ebook PDF + Promt luyện nói..."` nằm ở dữ liệu đã nhập trong PostgreSQL Production:

1. **Vị trí sửa trực tiếp trên CMS (`https://admin.tienganhtainha.com`):**
   - **Khả năng cao nhất (Bảng `courses`):** Vào menu **`Ebook & Khóa học`** → bấm **Sửa** sản phẩm Ebook → kiểm tra các ô sau:
     - Mục `1. Thông tin cơ bản` → **`Nhãn hiển thị`** (`tag_badge` / `curriculum.summary`) và **`Mô tả ngắn`** (`description` / `curriculum.description`).
     - Mục `4. Nội dung trang chi tiết` → **`Lợi ích`** (`benefits`), **`Mục lục / Giáo trình`** (`curriculum.sections`), **`Câu hỏi thường gặp`** (`curriculum.faqs`).
     - Mục `6. SEO` → **`Tiêu đề SEO`** (`seo_title`), **`Mô tả SEO`** (`seo_description`).
   - **Phòng hờ (Bảng `settings`):** Kiểm tra `Giao diện & Banner` (Tab `Bố cục & Banner` → Tiêu đề/Phụ đề/Badge các banner; Tab `Nội dung Trang chủ` → Hero / Quà tặng / Trọn bộ) và `Chính sách & Hỏi đáp`.
2. **Câu lệnh SQL kiểm tra & cập nhật an toàn trên PostgreSQL (nếu muốn xử lý nhanh đồng loạt):**
   ```sql
   -- BƯỚC 1: Kiểm tra chính xác dòng nào đang dính "Promt" (chỉ đọc)
   SELECT id, slug, title, tag_badge, type_badge, seo_title, seo_description
   FROM courses
   WHERE deleted_at IS NULL
     AND (
       title ILIKE '%promt%'
       OR tag_badge ILIKE '%promt%'
       OR type_badge ILIKE '%promt%'
       OR seo_title ILIKE '%promt%'
       OR seo_description ILIKE '%promt%'
       OR benefits::text ILIKE '%promt%'
       OR curriculum::text ILIKE '%promt%'
     );

   SELECT key FROM settings WHERE value ILIKE '%promt%';

   -- BƯỚC 2: Cập nhật an toàn (giữ nguyên hoa/thường: Promt -> Prompt, promt -> prompt)
   BEGIN;
   UPDATE courses
   SET title = REPLACE(REPLACE(title, 'Promt', 'Prompt'), 'promt', 'prompt'),
       tag_badge = REPLACE(REPLACE(tag_badge, 'Promt', 'Prompt'), 'promt', 'prompt'),
       type_badge = REPLACE(REPLACE(type_badge, 'Promt', 'Prompt'), 'promt', 'prompt'),
       seo_title = REPLACE(REPLACE(COALESCE(seo_title, ''), 'Promt', 'Prompt'), 'promt', 'prompt'),
       seo_description = REPLACE(REPLACE(COALESCE(seo_description, ''), 'Promt', 'Prompt'), 'promt', 'prompt'),
       benefits = REPLACE(REPLACE(benefits::text, 'Promt', 'Prompt'), 'promt', 'prompt')::jsonb,
       curriculum = REPLACE(REPLACE(curriculum::text, 'Promt', 'Prompt'), 'promt', 'prompt')::jsonb,
       updated_at = NOW()
   WHERE deleted_at IS NULL
     AND (
       title ILIKE '%promt%'
       OR tag_badge ILIKE '%promt%'
       OR type_badge ILIKE '%promt%'
       OR seo_title ILIKE '%promt%'
       OR seo_description ILIKE '%promt%'
       OR benefits::text ILIKE '%promt%'
       OR curriculum::text ILIKE '%promt%'
     );

   UPDATE settings
   SET value = REPLACE(REPLACE(value, 'Promt', 'Prompt'), 'promt', 'prompt'),
       updated_at = NOW()
   WHERE value ILIKE '%promt%';
   COMMIT;
   ```
   *(Lưu ý: nếu muốn tránh chuỗi `seo_title = NULL` thành `''`, có thể giữ `CASE WHEN seo_title IS NULL THEN NULL ELSE ... END` khi chạy thực tế.)*

---

## 4. Danh Sách File Dự Kiến Sửa (Theo Thứ Tự An Toàn: API → CMS → FE)

### Giai đoạn 1 — `lingo-api` (Backend)
1. **`d:\Project-WowUp\lingo-api\seed.sql`**
   - Thêm cột `promo_label VARCHAR(120),` vào định nghĩa `CREATE TABLE IF NOT EXISTS courses`.
2. **`d:\Project-WowUp\lingo-api\src\modules\courses\dto\create-course.dto.ts`**
   - Thêm `@IsString() @IsOptional() promoLabel?: string;`.
3. **`d:\Project-WowUp\lingo-api\src\modules\courses\courses.service.ts`**
   - Thêm hằng `DEFAULT_PROMO_LABEL = 'Ưu đãi ra mắt:'`.
   - Thêm `ensurePromoLabelColumn()` trong `onModuleInit()` chạy `ALTER TABLE courses ADD COLUMN IF NOT EXISTS promo_label VARCHAR(120)`.
   - Cập nhật SQL `SELECT` trong `getBySlug()` và `getAll()` (cả nhánh `isAdmin = true` và `isAdmin = false`) lấy thêm `c.promo_label`.
   - Cập nhật `createCourse()` và `updateCourse()`: nhận `data.promoLabel ?? data.promo_label`, sanitize qua `SecurityUtil.sanitizeText(...)`, giới hạn 120 ký tự, lưu `promo_label` (giữ nguyên giá trị hiện tại khi `updateCourse` không truyền key).
   - Cập nhật `mapToDto()`: trả về `promoLabel: (row.promo_label || '').trim() || DEFAULT_PROMO_LABEL` (đảm bảo bảo mật: tuyệt đối giữ nguyên cơ chế không trả `resourceLink`, `realRevenue`, `buyersCount`, `bankInfo` cho Public).
4. **`d:\Project-WowUp\lingo-api\src\modules\settings\landing-content.defaults.ts`**
   - Cập nhật câu mặc định tại `previewGoalBullets[2]` (L682) và `DEFAULT_FAQ_LIST[4].answer` (L219): `"hiểu mọi thứ bạn nghe mà không cần phụ đề"` → `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề"`.
   - Gia cố `mergeLandingContent()` để an toàn trước các field bị `null`/`undefined` trong JSON cũ của `bookContentAndGifts` (dùng helper chọn mảng/chuỗi hợp lệ, vẫn tôn trọng mảng rỗng `[]` hoặc chuỗi rỗng `""` nếu Admin chủ động xóa).

---

### Giai đoạn 2 — `lingo-cms` (Admin)
5. **`d:\Project-WowUp\lingo-cms\src\modules\settings\data\landing-content.defaults.ts`**
   - Đồng bộ câu mặc định tại `previewGoalBullets[2]` (L495) và `DEFAULT_FAQ_LIST[4].answer` (L32): `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề"`.
   - Đồng bộ logic gia cố `mergeLandingContent()` giống `lingo-api` để tránh `null` làm vỡ `v-for` trong Vue.
6. **`d:\Project-WowUp\lingo-cms\src\modules\settings\components\LandingContentEditor.vue`**
   - Trong khối `Đọc thử Chương 1` (ngay giữa `Đoạn mở đầu Chương 1` tại L1493 và `Mục 1.2` tại L1495), bổ sung 2 block nhập liệu gọn gàng, đúng thiết kế `#FAF7F2` + border `#E5E0D7` của CMS:
     - **Block 1.1 (`1.1 Cuốn sách này sẽ giúp bạn đạt được điều gì?`):**
       - Input `previewSection11Title` (Tiêu đề mục 1.1)
       - Textarea `previewSection11Lead` (Đoạn dẫn mục 1.1)
       - Input `previewSection11ListIntro` (Câu dẫn danh sách kỹ thuật)
       - Danh sách động `previewSection11Bullets` (`+ Thêm dòng` / `Xóa` dùng sẵn `addListItem` / `removeListItem`)
       - Danh sách động `previewSection11ClosingParagraphs` (`+ Thêm đoạn` / `Xóa`)
     - **Block Đích đến (`Đích đến của cuốn sách này`):**
       - Input `previewGoalHeading` (Tiêu đề khối Đích đến)
       - Textarea `previewGoalIntro` (Đoạn dẫn Đích đến)
       - Danh sách động `previewGoalBullets` (`+ Thêm dòng` / `Xóa`)
   - *(Bổ sung nhỏ)* Có thể gom thêm khối `Trong chương này bạn sẽ biết` (`previewHighlightsTitle` + `previewHighlightsList`) vào `<details>` thu gọn ngay trên Mục 1.1 để Admin sửa trọn vẹn Chương 1 nếu cần mà không làm rối form.
7. **`d:\Project-WowUp\lingo-cms\src\modules\courses\types\course.types.ts`**
   - Thêm `promoLabel?: string;` và `promo_label?: string;` vào `Course` và `CreateCourseDto`.
8. **`d:\Project-WowUp\lingo-cms\src\modules\courses\api\course.api.ts`**
   - Map `promoLabel: item.promoLabel ?? item.promo_label ?? ""` trong `getCourses()` và `getCourseById()`.
9. **`d:\Project-WowUp\lingo-cms\src\modules\courses\pages\CourseFormPage.vue`**
   - Thêm `promoLabel: "Ưu đãi ra mắt:"` vào `form` reactive state.
   - Tại mục `2. Giá bán` (L181–214), thêm ô input **`Nhãn ưu đãi giá`** (`placeholder="Ưu đãi ra mắt:"`, kèm chú thích: *"Chỉ hiện khi có Giá gốc cao hơn Giá bán. Để trống sẽ tự dùng mặc định “Ưu đãi ra mắt:”."* và dòng preview trực tiếp: `Ưu đãi ra mắt: 199.000đ · (Giá gốc 699.000đ)`).
   - Cập nhật `loadCourse()` (tạo mới → `"Ưu đãi ra mắt:"`; sửa → `data.promoLabel || data.promo_label || "Ưu đãi ra mắt:"`).
   - `handleSave()` tự động gửi `promoLabel` trong `payload` (`...form`).

---

### Giai đoạn 3 — `lingo-frontend` (Client Next.js)
10. **`d:\Project-WowUp\lingo-frontend\src\components\features\home\data\landing-content.data.ts`**
    - Cập nhật câu fallback `CHAPTER_ONE_PREVIEW_CONTENT.goalBullets[2]` (L689): `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề."`.
    - Gia cố `mergeLandingContent()` giống `lingo-api` / `lingo-cms`.
11. **`d:\Project-WowUp\lingo-frontend\src\components\features\home\data\faq.data.ts`**
    - Cập nhật câu fallback FAQ #5 (L40): `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề."`.
12. **`d:\Project-WowUp\lingo-frontend\src\components\features\home\sections\BookContentAndGiftsSection.tsx`**
    - Giữ render hoàn toàn từ `content` (API + fallback `mergeLandingContent`).
    - Bổ sung điều kiện hiển thị an toàn cho từng phần của Mục 1.1 và khối Đích đến (`previewSection11Title.trim()`, `previewSection11Lead.trim()`, `visibleSection11Bullets.length > 0`, `previewGoalHeading.trim()`, `visibleGoalBullets.length > 0`...) để nếu Admin xóa trắng 1 dòng hoặc 1 tiểu mục thì không sinh thẻ rỗng / tiêu đề mồ côi.
    - Đổi `key={bullet}` / `key={goal}` / `key={paragraph}` sang `key={`${index}-${item}`}` để tránh lỗi duplicate key.
13. **`d:\Project-WowUp\lingo-frontend\src\components\features\home\data\courses.data.ts`**
    - Thêm `promoLabel?: string;` vào interface `Course`.
    - Thêm hằng `DEFAULT_PROMO_LABEL = "Ưu đãi ra mắt:"` và helper `resolvePromoLabel(raw?: string | null): string` (fallback `"Ưu đãi ra mắt:"` và chuẩn hóa đúng 1 dấu `:` ở cuối).
14. **`d:\Project-WowUp\lingo-frontend\src\components\features\course-detail\types\index.ts`**
    - Thêm `promoLabel?: string;` vào interface `CourseDetail`.
15. **`d:\Project-WowUp\lingo-frontend\src\components\features\home\components\CourseCard.tsx`**
    - Cập nhật khối giá (L88–98):
      - Khi có giảm giá (`originalPrice && originalPrice > price`):
        - Dòng 1: `<span className="text-sm font-semibold text-ink">{promoLabel}</span>` + `<span className="text-2xl font-bold text-price">{formatCurrencyVND(course.price)}</span>` (flex wrap gọn gàng).
        - Dòng 2: `(Giá gốc {formatCurrencyVND(course.originalPrice)})` dạng chữ nhỏ, màu phụ `text-muted-foreground` (gạch ngang số tiền gốc hoặc giữ gọn gàng, dễ đọc cả mobile và desktop).
      - Khi **không** có giảm giá (`!originalPrice || originalPrice <= price`): chỉ hiện 1 dòng giá bình thường `{formatCurrencyVND(course.price)}` (không hiện nhãn ưu đãi hay giá gốc).
16. **`d:\Project-WowUp\lingo-frontend\src\components\features\course-detail\sections\CoursePurchaseSection.tsx`**
    - Áp dụng đồng bộ format 2 dòng cho cả **Desktop sidebar** (L42–54) và **Mobile sticky bar** (L92–102):
      - **Desktop:**
        - Dòng 1: nhãn `{promoLabel}` + giá bán `{formatCurrencyVND(course.price)}` (căn baseline gọn, không tràn khung `340px`).
        - Dòng 2 (khi `savings > 0`): `(Giá gốc {formatCurrencyVND(course.originalPrice)})` + badge `Tiết kiệm ...` gọn gàng.
      - **Mobile sticky bar:**
        - Dòng 1: `{promoLabel} {formatCurrencyVND(course.price)}` (font nhỏ vừa vặn `text-xs` cho nhãn + `text-xl` cho giá để nút CTA vẫn rộng rãi trên màn 360px, không tràn ngang).
        - Dòng 2 (khi `savings > 0`): `(Giá gốc {formatCurrencyVND(course.originalPrice)})` (`text-xs text-muted-foreground`).
17. **`d:\Project-WowUp\lingo-frontend\src\components\features\home\sections\CoursesSection.tsx`**
    - Tính toán động `productTypeCounts = { EBOOK: ebookCount, COURSE: courseCount }`.
    - Lọc `availableProductTypes = (["EBOOK", "COURSE"] as const).filter((type) => productTypeCounts[type] > 0)`.
    - **Quy tắc ẩn/hiện thanh lọc chính:**
      - Nếu `availableProductTypes.length <= 1`: **Ẩn hoàn toàn** thanh lọc `Tất cả | Ebook | Khóa học` và tự động đặt `effectiveProductType = availableProductTypes[0] ?? "ALL"` (tránh trường hợp CMS `catalogDefaultFilter` đang là `"COURSE"` trong khi `courseCount === 0` làm ẩn nhầm Ebook!).
      - Nếu `availableProductTypes.length > 1`: Hiển thị thanh lọc chỉ gồm các tab có `count > 0` (`Tất cả`, `Ebook`, `Khóa học`). Khi sau này thêm khóa học mới (`courseCount > 0`), thanh lọc tự động xuất hiện trở lại.
    - **Quy tắc tối ưu thanh lọc danh mục phụ (`scopedCategories`):**
      - Đếm số sản phẩm thực tế theo từng `categoryId` trong phạm vi `effectiveProductType`.
      - Ẩn mọi danh mục có `count === 0`. Chỉ hiển thị thanh danh mục phụ khi có **từ 2 danh mục trở lên** có sản phẩm (`populatedCategories.length > 1`). Nếu `activeCategory` đang chọn rơi vào danh mục 0 sản phẩm → tự fallback về `"all"`.
    - **Tinh chỉnh dòng mô tả tiêu đề khối:** Khi `availableProductTypes.length <= 1` (chỉ có Ebook), hiển thị mô tả phù hợp thay vì nhắc "Lọc nhanh giữa Ebook và Khóa học" khi thanh lọc đang ẩn.

---

## 5. Kiểm Soát Rủi Ro & Backward-Compatibility

| Kịch bản rủi ro | Biện pháp kiểm soát |
| --- | --- |
| **Deploy FE trước API (hoặc API restart chậm)** | FE nhận `course.promoLabel === undefined` → `resolvePromoLabel()` tự fallback `"Ưu đãi ra mắt:"`. Với Mục 1.1, API hiện đã trả sẵn 8 field trong `bookContentAndGifts` và FE có `mergeLandingContent()` dự phòng → **Zero crash, không lệch UI**. |
| **Deploy API trước CMS & FE** | Cột `courses.promo_label` là `NULLABLE`; `createCourse`/`updateCourse` không bắt buộc `promoLabel`. CMS cũ gửi payload không có `promoLabel` vẫn tạo/sửa sản phẩm bình thường và không làm mất `promo_label` đã lưu. FE cũ bỏ qua field thừa `promoLabel` từ JSON response. |
| **Admin để trống ô `Nhãn ưu đãi giá` trên CMS** | API lưu `NULL` và trả fallback `"Ưu đãi ra mắt:"` (đồng thời FE cũng fallback `"Ưu đãi ra mắt:"`). Nhờ đó website **không bao giờ rơi lại lỗi hiển thị 2 con số giá trần `199.000đ 699.000đ` thiếu ngữ cảnh**. Nếu sản phẩm không giảm giá (`originalPrice <= price`), FE tự động không hiện nhãn ưu đãi và không hiện dòng `(Giá gốc ...)`. |
| **Admin nhập `Ưu đãi tháng 12` (không gõ dấu `:`) hoặc `Ưu đãi ra mắt:` (có dấu `:`)** | Helper `resolvePromoLabel` chuẩn hóa `label.replace(/:+$/, "") + ":"` → luôn hiển thị chuẩn 1 dấu `:` (`Ưu đãi tháng 12: 199.000đ`), không bị `::`. |
| **Admin xóa trắng 1 dòng trong Mục 1.1 / Đích đến** | FE lọc `.filter((line) => line.trim())` trước khi render `<li>`/`<p>`; ẩn luôn heading/list nếu toàn bộ mục rỗng. `mergeLandingContent()` bảo toàn mảng rỗng `[]` khi Admin chủ động xóa toàn bộ bullet, chỉ fallback khi key bị `undefined`/`null`. |
| **DB cũ đã lưu `landing_content` chưa có field 1.1** | `mergeLandingContent()` merge với `DEFAULT_LANDING_CONTENT.bookContentAndGifts` nên CMS tự nạp đầy đủ nội dung mặc định đã chuẩn QC lên form; bấm Lưu sẽ ghi đầy đủ vào DB, không bị ghi đè rỗng. |
| **Cache Next.js (`cacheLife("minutes")`)** | Trang chủ `/`, `/ebook-khoa-hoc`, `/ebook/[slug]` đang cache theo phút; riêng `CoursesSection` trên Client có `useEffect` fetch tươi `cached: false`. Sau khi Admin lưu trên CMS, chờ tối đa ~1–5 phút (hoặc hard reload) để ISR cập nhật HTML SSR. |
| **Bảo mật & Quy tắc dự án (`AGENTS.md`)** | Không chỉnh sửa luồng gửi mail (`mail.config.ts`, `mail.service.ts`, `api/mail/send/route.ts`). Không trả `resource_link`, `realRevenue`, `buyersCount`, `bankInfo` trên Public API. Giữ nguyên thương hiệu `EngNest`. |

---

## 6. Checklist Kiểm Thử End-to-End (E2E)

### A. Kiểm tra Build & Static Checks (Cả 3 repo)
- [ ] `lingo-api`: `npx tsc -p tsconfig.build.json --noEmit` & `npm run build` (0 lỗi).
- [ ] `lingo-cms`: `npm run build` (`vue-tsc && vite build`, 0 lỗi).
- [ ] `lingo-frontend`: `npx tsc --noEmit`, `npm run lint`, `npm run build` (0 lỗi).

### B. Kiểm thử Hạng mục 1 — Đọc thử Chương 1 (Mục 1.1 & Đích đến)
- [ ] Mở CMS (`Giao diện & Banner` → Tab `Nội dung Trang chủ` → Nhóm `06. 12 Chương, Đọc thử...`): thấy đầy đủ block **Mục 1.1** và **Đích đến của cuốn sách này** nằm đúng giữa `Đoạn mở đầu Chương 1` và `Mục 1.2`.
- [ ] Kiểm tra giá trị hiển thị: không có ô nào bị trắng bất thường; bullet cuối Đích đến hiển thị `"hiểu phần lớn nội dung bạn nghe mà không cần phụ đề."`.
- [ ] Thử sửa 1 dòng tiêu đề Mục 1.1 + 1 bullet trong Đích đến + thêm/xóa 1 dòng trống → bấm **Lưu thay đổi**.
- [ ] **F5 trang CMS** → dữ liệu vừa sửa còn nguyên vẹn, không bị reset về mặc định.
- [ ] Gọi `GET /api/settings/public` → xác nhận `landing_content.bookContentAndGifts` trả đúng dữ liệu vừa lưu.
- [ ] Mở Trang chủ (`/` → mục `#doc-thu`) trên Desktop & Mobile → hiển thị đúng nội dung vừa sửa, không có thẻ `<li>`/`<p>` rỗng.

### C. Kiểm thử Hạng mục 2 — Giá ưu đãi (`promoLabel`)
- [ ] Mở CMS (`Ebook & Khóa học` → Sửa Ebook hiện có): mục `2. Giá bán` hiện ô `Nhãn ưu đãi giá` mặc định `"Ưu đãi ra mắt:"`.
- [ ] Đổi thành `"Ưu đãi tháng 12"` → bấm **Lưu thay đổi** → **F5 trang CMS** → ô vẫn giữ `"Ưu đãi tháng 12"`.
- [ ] Gọi `GET /api/courses` và `GET /api/courses/:slug` (không gửi Bearer token) → xác nhận có `promoLabel: "Ưu đãi tháng 12"` và **KHÔNG** lộ `resourceLink`, `realRevenue`, `buyersCount`.
- [ ] Mở FE Trang chủ (`/`), `/ebook-khoa-hoc`, và `/ebook/[slug]`:
  - Desktop & Mobile (360px/390px): hiển thị đúng 2 dòng `Ưu đãi tháng 12: 199.000đ` và `(Giá gốc 699.000đ)`, không vỡ layout/tràn ngang.
- [ ] Test trường hợp xóa trắng ô `Nhãn ưu đãi giá` và Lưu → FE tự fallback `"Ưu đãi ra mắt: 199.000đ"`.
- [ ] Test trường hợp sản phẩm không giảm giá (`originalPrice === price` hoặc `0`) → FE chỉ hiện giá bán, không hiện `"Ưu đãi ra mắt:"` hay `"(Giá gốc ...)"`.

### D. Kiểm thử Hạng mục 3 — Chính tả `"Promt"` → `"Prompt"`
- [ ] Xác nhận 0 kết quả `promt` trên cả 3 repo code.
- [ ] Chạy câu lệnh `SELECT` kiểm tra DB Production (hoặc rà trên CMS) → sửa toàn bộ bản ghi chứa `Promt` → kiểm tra lại FE không còn xuất hiện chữ `Promt`.

### E. Kiểm thử Hạng mục 4 — Bộ lọc sản phẩm động
- [ ] Khi DB chỉ có Ebook (`ebookCount > 0`, `courseCount === 0`):
  - Cả Trang chủ (`/`) và `/ebook-khoa-hoc` **ẩn hoàn toàn** thanh lọc `Tất cả | Ebook | Khóa học`.
  - Sản phẩm Ebook vẫn hiển thị đầy đủ (kể cả khi CMS từng cấu hình `catalogDefaultFilter = "COURSE"`).
  - Các danh mục phụ có `count === 0` bị ẩn; nếu chỉ còn `<= 1` danh mục có sản phẩm thì ẩn luôn thanh danh mục phụ.
- [ ] Tạo thử 1 Khóa học (`productType = "COURSE"`, `status = "PUBLISHED"`):
  - Thanh lọc `Tất cả | Ebook | Khóa học` **tự động hiện lại**, chuyển tab mượt mà, không còn tab nào có số lượng `0`.
  - Xóa/chuyển về `DRAFT` khóa học test → thanh lọc tự động ẩn lại.
