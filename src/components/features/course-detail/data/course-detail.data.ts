export interface CourseFaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Danh sách câu hỏi thường gặp mặc định (FAQ) cho tất cả các trang chi tiết khóa học.
 * Cố định tĩnh, không phụ thuộc API.
 */
export const COURSE_DETAIL_FAQS: readonly CourseFaqItem[] = [
  {
    id: "faq-learning-format",
    question: "Hình thức học thế nào? Có cần chờ mở lớp không?",
    answer:
      "Toàn bộ video bài giảng và tài liệu số đã được biên soạn và đóng gói sẵn sàng. Sau khi hoàn tất thanh toán, bạn có thể truy cập học ngay lập tức trên máy tính hoặc điện thoại mà không cần phải chờ mở lớp.",
  },
  {
    id: "faq-delivery-time",
    question: "Sau bao lâu thì nhận được khóa học và tài liệu?",
    answer:
      "Ngay sau khi hệ thống BankNoti xác nhận chuyển khoản thành công (thường chỉ mất từ 1 đến 3 phút), đường link truy cập tài liệu và khóa học sẽ tự động được gửi thẳng về địa chỉ email bạn đã nhập.",
  },
  {
    id: "faq-lifetime-access",
    question: "Tôi được xem lại bài học bao nhiêu lần?",
    answer:
      "Khóa học và trọn bộ tài liệu số được sở hữu trọn đời. Bạn có thể xem lại bài giảng và tải tài liệu về máy không giới hạn số lần, hoàn toàn không phát sinh thêm bất kỳ chi phí duy trì hàng tháng nào.",
  },
  {
    id: "faq-academic-support",
    question: "Tôi có được hỗ trợ chuyên môn nếu không hiểu bài?",
    answer:
      "Có. Đội ngũ giáo viên và chuyên viên hỗ trợ của EngNest luôn sẵn sàng đồng hành qua nhóm học tập riêng và kênh hỗ trợ 24/7 để giải đáp mọi thắc mắc học tập của bạn.",
  },
] as const;
