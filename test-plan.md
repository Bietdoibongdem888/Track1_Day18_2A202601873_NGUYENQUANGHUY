# Prototype Test Plan & Facilitation Protocol

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design
**Case Continuity:** `Case B — AI Notes: Personal Learning Notes` (Day 17)
**Facilitators:** Nguyễn Quang Huy (`2A202601873`) & Lăng Thị Phương Huế (`2A202601915`)
**Target Participants:** Active Online Learners (Học viên trực tuyến chủ động ghi chép, chụp màn hình, lưu tài liệu bài giảng).

---

## 1. Roster & Counterbalancing Execution Plan

Để giảm thiểu tối đa các tác động do thứ tự trải nghiệm (Order and Learning effects), nhóm áp dụng ma trận Counterbalancing xoay vòng hoàn chỉnh cho 3 người học thực tế:

| Session | Người tham gia (Tester) | Mã học viên | Người điều phối (Facilitator) | Thứ tự trải nghiệm (Order) | Hồ sơ ghi chép phản hồi |
|---|---|---|---|---|---|
| **Session 1** | **Cao Các Tường** | `2A202601236` | Nguyễn Quang Huy | `Option A → 🔄 Reset → Option B → 🔄 Reset → Option C` | [`prototype-feedback-note.md`](./prototype-feedback-note.md) |
| **Session 2** | **Đinh Lê Quỳnh Phương** | `2A202601865` | Lăng Thị Phương Huế | `Option B → 🔄 Reset → Option C → 🔄 Reset → Option A` | [`docs/feedback-hue.md`](./docs/feedback-hue.md) |
| **Session 3** | **Đặng Đức Hòa** | `2A202601351` | Huy & Huế (Đồng điều phối) | `Option C → 🔄 Reset → Option A → 🔄 Reset → Option B` | [`docs/feedback-tester3.md`](./docs/feedback-tester3.md) |

---

## 2. Core 20-Minute Test Timeline (Khung Thời Gian 20 Phút Tiêu Chuẩn)

Quy trình kiểm thử được chuẩn hóa trong 20 phút cho mỗi tester:

* **0:00 – 2:00 (Khởi động & Bối cảnh):** Giới thiệu mục đích nghiên cứu, tạo không khí thoải mái, cam kết không kiểm tra năng lực cá nhân, làm rõ bài tập học thuật mẫu và kích hoạt tư duy nói to (Think-Aloud).
* **2:00 – 14:00 (Thực hiện Nhiệm vụ trên 3 Phương án — ~4 phút mỗi Option):**
  - Trải nghiệm Phương án 1 theo thứ tự phân công (~4 phút) → Bấm nút **🔄 Reset Scenario**.
  - Trải nghiệm Phương án 2 theo thứ tự phân công (~4 phút) → Bấm nút **🔄 Reset Scenario**.
  - Trải nghiệm Phương án 3 theo thứ tự phân công (~4 phút) → Hoàn thành nhiệm vụ.
* **14:00 – 18:00 (Phỏng vấn So sánh & Đánh đổi):** Phỏng vấn nhanh lý do lựa chọn, xếp hạng A/B/C, phân tích sự đánh đổi và xác định ranh giới tương tác Human–AI.
* **18:00 – 20:00 (Tổng hợp & Hoàn thiện Feedback Note):** Người điều phối rà soát lại các ghi chép quan sát hành vi, lưu giữ các trích dẫn nguyên văn và chốt hồ sơ phiên.

---

## 3. Outcome-Based Task & Think-Aloud Instructions

> **Nhiệm vụ cho Tester:**
> *"Giả sử ngày mai bạn cần ôn lại một bài học kỹ thuật về Raft và Paxos trong môn Hệ phân tán. Bạn sẽ được trải nghiệm 3 cách tương tác khác nhau giữa Người và AI để tạo tài liệu ôn tập. Với mỗi cách, hãy cố gắng tạo một bộ tài liệu mà bạn cảm thấy đủ tin cậy để sử dụng, bao gồm: khoảng 3–4 ý chính và ít nhất 2 thẻ flashcards. Bạn cứ thao tác theo cách tự nhiên nhất."*

> **Yêu cầu Think-Aloud:**
> *"Trong suốt quá trình sử dụng, bạn hãy cố gắng nói thành tiếng mọi suy nghĩ xuất hiện: bạn đang tìm gì, bạn hiểu gì, bạn không hiểu gì, bạn đang kỳ vọng điều gì xảy ra, điều gì khiến bạn bị khựng lại, và điều gì làm bạn cảm thấy yên tâm hoặc không yên tâm."*

---

## 4. Primary Observation Focus (Tối Đa 5 Khía Cạnh Quan Sát Cốt Lõi)

Người điều phối tập trung ghi nhận chính xác 5 khía cạnh hành vi:

1. **First Action:** Hành động đầu tiên ngay khi mở màn hình (đọc transcript, tìm nút AI, cuộn trang, tự gõ ghi chú thủ công...).
2. **Hesitation / Misunderstanding:** Điểm dừng lâu (> 3 giây), thao tác lặp, bối rối trước trang trắng, hiểu sai nhãn giao diện hoặc ngợp thông tin.
3. **Evidence Read / Ignored:** Hành vi tương tác với trích dẫn nguồn (§1.1, §2.3), điểm tin cậy Certainty Score, hoặc Bảng so sánh Diff Audit (đọc kỹ, đối chiếu dòng gốc, hay bỏ qua).
4. **Correction / Recovery / Help Needed:** Cách tester sửa đổi nội dung (Inline Edit, Reject, Delete, 1-Click Rollback) và có cần người điều phối trợ giúp hay không.
5. **Final Choice, Reason & Trade-off:** Lựa chọn phương án tối ưu nhất, xếp hạng 1-2-3, trích dẫn nguyên văn lý do và sự đánh đổi nhận thức được báo cáo.

---

## 5. Facilitator Rules & Neutral Rescue Lines

### Nguyên tắc Điều phối:
- Tester toàn quyền cầm chuột/bàn phím; người điều phối tuyệt đối không thao tác hộ.
- Giữ im lặng khi tester đang suy nghĩ; không giải thích trước các biểu tượng hoặc tính năng.
- Tuyệt đối không hỏi câu dẫn dắt như: *"Bạn thấy AI này thông minh không?"* hay *"Giao diện này đẹp hơn đúng không?"*.

### Câu Ứng cứu Trung lập (Neutral Rescue Lines):
- Khi tester im lặng quá 10 giây: *"Bạn cứ nói to bất kỳ suy nghĩ nào trong đầu nhé."*
- Khi tester bị kẹt không biết làm gì tiếp theo: *"Bạn đang tìm kiếm chức năng gì trên màn hình?"*
- Khi tester hỏi hệ thống hoạt động thế nào: *"Theo bạn, nút này nên hoạt động như thế nào là hợp lý nhất?"*

---

## 6. Phụ lục: Bộ Câu hỏi Phỏng vấn Mở rộng (Optional Extended Post-Test Appendix)

*(Dành cho các phiên phỏng vấn sâu ngoài giờ hoặc khi thời gian cho phép)*

1. Khi nhìn thấy màn hình đầu tiên của từng phương án, bạn nghĩ mình cần phải làm gì?
2. Điều gì xảy ra khác với suy nghĩ ban đầu của bạn?
3. Bạn có để ý các con số phần trăm (Certainty Score) hay chip trích dẫn nguồn (§1.1, §2.3) không? Bạn hiểu chúng như thế nào?
4. Bạn có bấm vào xem trích dẫn nguồn bài giảng không? Tại sao có / tại sao không?
5. Khi thấy một nội dung AI tạo ra chưa đúng ý, bạn đã làm gì để sửa?
6. Bảng so sánh Diff (ở Option C) hay Compact Diff (ở Option B) giúp ích gì cho bạn?
7. Bạn đã từng bấm nút Rollback chưa? Cảm giác khi biết có nút Rollback như thế nào?
8. Nếu phải chọn duy nhất 1 phương án để học tập hàng ngày, bạn chọn phương án nào?
9. Hãy xếp hạng 3 phương án theo thứ tự từ phù hợp nhất đến kém phù hợp nhất.
10. Đánh đổi lớn nhất khi bạn chọn phương án đó là gì?
11. Việc gì bạn muốn AI làm hoàn toàn tự động?
12. Việc gì bạn bắt buộc phải tự tay kiểm tra và duyệt?
13. Điều gì bạn tuyệt đối cấm AI tự ý thay đổi mà không hỏi trước?
14. Điều gì khiến bạn tin tưởng một ghi chú do AI tạo ra?
15. Bạn có cảm giác bài ghi chú này là "của mình" hay "của AI" khi dùng từng phương án?
16. Điểm gây khó chịu hoặc mất thời gian nhất trong toàn bộ trải nghiệm là gì?
17. Nếu được thay đổi đúng 1 điểm duy nhất để sản phẩm tốt hơn, bạn muốn đổi điều gì?
