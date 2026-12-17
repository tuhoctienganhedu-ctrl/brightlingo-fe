export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Danh sách 6 câu hỏi thường gặp mặc định từ bộ nội dung “Tôi tự học tiếng Anh – Trịnh Nhung”.
 * Được dùng làm dữ liệu fallback khi CMS chưa cấu hình faqs_list.
 */
export const DEFAULT_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-lost-foundation",
    question: "Mình mất gốc, học dở thì có theo được không?",
    answer:
      "Có. Chương 2 có phiên bản đơn giản cho người chưa nghe hiểu được khi bỏ phụ đề: mỗi ngày xem ít nhất 30 phút đến 1 giờ nội dung bạn thích, cộng một bài tập nhỏ là suy nghĩ bằng tiếng Anh. Khi chưa biết diễn đạt, bạn dùng công cụ dịch hoặc AI để tìm cách nói, rồi luyện lại vài lần.",
  },
  {
    id: "faq-busy-schedule",
    question: "Mình rất bận, mỗi ngày cần bao nhiêu thời gian?",
    answer:
      "Mục tiêu là tổng cộng khoảng 30 phút mỗi ngày, nhưng không cần dồn vào một lúc. Bạn chia nhỏ: vài phút buổi sáng, 10 phút giờ nghỉ, 10 phút ôn buổi tối. Mới bắt đầu, 5 đến 10 phút cũng đủ để vào nhịp. Sự đều đặn quan trọng hơn sự hoàn hảo.",
  },
  {
    id: "faq-fluency-expectation",
    question: "Đọc xong sách là mình nói được tiếng Anh?",
    answer:
      "Không, và tác giả nói rõ điều này. Đọc ebook chỉ cho bạn thông tin. Sự lưu loát đến từ việc luyện tập đều đặn, ít nhất 30 phút mỗi ngày, trong ít nhất 6 tháng. Sách cho bạn lộ trình và hệ thống để việc luyện tập đó nhẹ nhàng, dễ duy trì.",
  },
  {
    id: "faq-extra-tool-cost",
    question: "Mình có tốn thêm tiền cho công cụ không?",
    answer:
      "Sách giới thiệu các công cụ như ChatGPT, Gemini, ElevenLabs và transcript trên YouTube. Riêng ElevenLabs, tác giả cho biết bản miễn phí là quá đủ cho bài tập phát âm. Bạn cũng không bắt buộc phải dùng đúng công cụ nào, đây là khung phương pháp để bạn điều chỉnh.",
  },
  {
    id: "faq-american-accent",
    question: "Mình có bắt buộc phải nói giọng Mỹ không?",
    answer:
      "Không. Sách thiên về giọng Mỹ vì tác giả nói giọng Mỹ, nhưng bạn có thể học bất kỳ accent nào. Mục tiêu quan trọng nhất là nói rõ ràng, chính xác, và hiểu phần lớn nội dung bạn nghe mà không cần phụ đề. Nếu muốn đi xa hơn về giọng Mỹ, bạn có khóa phát âm đi kèm làm quà tặng.",
  },
  {
    id: "faq-shy-speaking",
    question: "Mình ngại nói chuyện với người khác thì sao?",
    answer:
      "Chính vì vậy sách có chương Self-talk: bạn luyện nói một mình, không ai đánh giá, rồi mới bước sang nói với người thật. Tác giả đã làm đúng như vậy suốt nhiều tháng. Và cộng đồng cùng học giúp bạn không phải đi một mình.",
  },
] as const;
