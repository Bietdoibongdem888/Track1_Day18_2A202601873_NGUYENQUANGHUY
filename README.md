# Track 1 — Day 18: Multiple Prototypes — Human–AI Design

## 1. Thông tin cá nhân và nhóm

**Họ và tên:** Nguyễn Quang Huy<br>
**Mã học viên (MHV):** `2A202601873`<br>
**Vai trò chính:** Primary Owner Option A, Shared Prototype Architecture & Technical Integration

### Thành viên nhóm (Team of 2 Members)
- **Nguyễn Quang Huy** — MHV: `2A202601873` (Chịu trách nhiệm chính Option A + Kiến trúc chung + Tích hợp kỹ thuật)
- **Lăng Thị Phương Huế** — MHV: `2A202601915` (Chịu trách nhiệm chính Option B + Thiết kế tương tác Human–AI + Thử nghiệm)
- **Option C:** Đồng phát triển và chịu trách nhiệm chung bởi cả hai thành viên.

**Case:** VLearn AI Study Assistant — Smart Lecture Notes & Learning Companion (*Chuyên đề Hệ phân tán: Raft vs. Paxos Consensus Algorithms*).

---

## 2. Hypothesis Problem Statement

> **Khi** chuẩn bị bài ôn tập cho các môn học kỹ thuật phức tạp (Distributed Systems),<br>
> **người học (sinh viên VLearn)** gặp khó khăn trong việc tổng hợp khái niệm chính và tự tạo bộ thẻ ghi nhớ (flashcards)<br>
> **vì** nội dung bài giảng dài, nặng thuật ngữ và lo ngại AI tạo thông tin sai lệch (hallucination) mà không có nguồn đối chiếu,<br>
> **dẫn đến** tốn 3+ giờ dò soát thủ công hoặc nguy cơ học thuộc nội dung AI tạo sai.

### Five Problem Components
- **User:** Sinh viên đại học / học viên VLearn ngành CNTT/Kỹ thuật.
- **Situation:** Chuẩn bị ôn thi giữa kỳ môn Hệ phân tán (2 ngày trước ngày thi) từ transcript bài giảng 90 phút.
- **Job:** Tổng hợp 3-4 ý chính và tối thiểu 2 flashcards đã được kiểm chứng nguồn gốc bài giảng.
- **Barrier:** Khối lượng bài giảng dài, thuật ngữ trừu tượng, sợ AI bịa đặt khái niệm thiếu căn cứ.
- **Consequence:** Mất 3+ giờ dò soát thủ công hoặc học thuộc kiến thức sai trong kỳ thi.

### Evidence Initially Supporting the Hypothesis
- Sinh viên chuyên ngành thường phải đọc đi đọc lại bản ghi âm hoặc slide để tự soạn đề cương vì các công cụ tóm tắt thông thường không dẫn chứng câu văn gốc.
- Sinh viên có tâm lý e ngại AI đưa ra các định nghĩa nghe có vẻ đúng nhưng sai lệch trong các điều kiện biên của thuật toán.

### Still Unproven
- Liệu người học sẵn sàng bỏ thêm bao nhiêu thời gian để tự kiểm tra nguồn đối chiếu so với việc chấp nhận kết quả AI nhanh chóng?
- Mức độ tin cậy của sinh viên có duy trì ổn định sau khi sử dụng công cụ qua nhiều kỳ học hay không?

---

## 3. Three Solution Options (70% Shared Shell)

Cả 3 phương án đều dùng chung 100% bối cảnh, nhiệm vụ và bộ dữ liệu transcript mẫu (§1.1 đến §3.2) nhưng khác biệt căn bản về cơ chế tương tác:

| Phương án | Cơ chế giải pháp (Solution Mechanism) | Mức độ tự chủ AI (AI Agency) | Đánh đổi chính (Main Trade-off) |
|---|---|---|---|
| **Option A: User-Led Manual Assist**<br>*(Owner: Nguyễn Quang Huy)* | Người học tự duyệt phân đoạn bài giảng, tự gõ ghi chú và chỉ gọi AI hỗ trợ tóm tắt hoặc tạo flashcard khi bấm nút cho đoạn cụ thể. | `ASK / DON'T ACT`<br>(AI thụ động, chỉ chạy khi được yêu cầu rõ ràng) | Kiểm soát tối đa, loại bỏ hoàn toàn nội dung không mong muốn ↔ Tốn nhiều công sức thao tác thủ công. |
| **Option B: Human + AI Co-Creation**<br>*(Owner: Lăng Thị Phương Huế)* | AI tự động đề xuất bản thảo ban đầu nhưng gắn chip dẫn nguồn (§1.1, §2.3) và điểm tin cậy (Certainty Score); người học cùng AI rà soát, lọc ý và prompt bổ sung. | `ACT to suggest / ASK before committing`<br>(AI gợi ý sẵn, người duyệt trước khi chốt) | Cân bằng tốc độ cao và độ tin cậy trích xuất ↔ Đòi hỏi người học phải tập trung rà soát từng dòng. |
| **Option C: Autonomous AI Study Kit**<br>*(Joint Ownership: Huy & Huế)* | AI tự động phân tích và tạo trọn gói bộ tóm tắt + flashcard ngay khi mở bài học, đi kèm Bảng kiểm toán Diff Log và nút 1-Click Rollback về bản gốc. | `ACT`<br>(AI chủ động khởi tạo toàn bộ tài liệu) | Tốc độ tức thì, không tốn công gõ ↔ Rủi ro thiên kiến tự động hóa (Automation bias) nếu lười kiểm tra diffs. |

---

## 4. Đóng góp của tôi trong nhóm (Contribution of Nguyễn Quang Huy)

- **Chịu trách nhiệm chính Option A:** Thiết kế luồng làm việc User-Led, xây dựng component duyệt bài giảng theo phân đoạn và cơ chế gọi trợ lý AI theo yêu cầu (On-demand).
- **Thiết kế Kiến trúc Prototype chung:** Xây dựng ứng dụng Vite + React + TypeScript, cấu trúc 70% Shared Shell, thiết kế hệ thống CSS Dark Glassmorphism đạt chuẩn WCAG 2.1 AA.
- **Cài đặt cơ chế Reset toàn cục:** Lập trình nút **🔄 Reset Scenario** ở Header giúp xóa sạch dữ liệu phiên trước và đưa kịch bản về trạng thái ban đầu để kiểm thử công bằng.
- **Đồng phát triển Option C:** Cùng bạn Huế xây dựng Bảng kiểm toán thay đổi (Diff Audit Console) và nút 1-Click Rollback bảo vệ quyền quyết định tối cao của người dùng.
- **Quản lý Kỹ thuật & QA:** Thiết lập cấu hình dự án, chạy kiểm thử biên dịch và linter đạt 100% không lỗi.
- **Thực hiện vai trò Facilitator Session 1:** Chuẩn bị hồ sơ ghi nhận phản hồi `prototype-feedback-note.md` và tuân thủ nghiêm ngặt nguyên tắc không làm giả dữ liệu người dùng.

---

## 5. Prototype Feedback & Research Status

- **Nguyên tắc cốt lõi:** Nhóm tuân thủ nghiêm ngặt quy tắc **No Fake Evidence** của VLearn. Toàn bộ các trường dữ liệu quan sát hành vi người dùng, trích dẫn phỏng vấn và lựa chọn phương án thắng cuộc được đánh dấu minh bạch:
  ```text
  REAL USER EVIDENCE REQUIRED — NOT ESTABLISHED FROM AVAILABLE EVIDENCE
  ```
- **Hồ sơ phản hồi cá nhân của Nguyễn Quang Huy:** Chi tiết tại [`prototype-feedback-note.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/prototype-feedback-note.md).
- **Hồ sơ phản hồi của Lăng Thị Phương Huế:** Chi tiết tại [`docs/feedback-hue.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/feedback-hue.md).
- **Hồ sơ phản hồi độc lập thứ ba:** Chi tiết tại [`docs/feedback-tester3.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/feedback-tester3.md).
- **Tổng hợp phản hồi nhóm:** Chi tiết tại [`group-feedback-synthesis.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/group-feedback-synthesis.md).
- **Kế hoạch kiểm thử & Kịch bản dẫn dắt:** Chi tiết tại [`test-plan.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/test-plan.md).

---

## 6. AI Support Log (Nhật ký sử dụng AI của Nguyễn Quang Huy)

- **AI đã giúp tôi ở đâu:** Hỗ trợ phân tích yêu cầu Master Prompt Day 18; brainstorm và rà soát tính khác biệt thực chất (Distance Check) giữa A/B/C; tạo dữ liệu mẫu bài giảng phân đoạn chất lượng cao; hỗ trợ lập trình React/CSS cho Option A và cơ chế Reset toàn cục.
- **AI sai hoặc hạn chế ở đâu:** AI ban đầu có xu hướng tự động hóa cả Option A làm mất tính chất User-Led; có xu hướng bịa đặt trích dẫn tester giả để làm đẹp báo cáo; và cơ chế reset gợi ý ban đầu không dọn sạch bộ nhớ cache.
- **Tôi đã tự sửa / quyết định lại điều gì:** Kiên quyết giữ Option A ở chế độ `ASK / DON'T ACT`; thiết lập cơ chế `resetKey` unmount component để xóa sạch dữ liệu phiên cũ; áp dụng cờ `REAL TESTER EVIDENCE REQUIRED` trên toàn bộ tài liệu nghiên cứu; và tinh chỉnh bảng màu đạt chuẩn WCAG 2.1 AA.
- **Chi tiết nhật ký:** Xem tại [`ai-support-log.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/ai-support-log.md) (và nhật ký của bạn Huế tại [`docs/ai-support-log-hue.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/ai-support-log-hue.md)).

---

## 7. Hướng dẫn chạy ứng dụng Prototype (Run Instructions)

```bash
# 1. Cài đặt các thư viện phụ thuộc
npm install

# 2. Chạy môi trường phát triển (Dev Server)
npm run dev

# 3. Kiểm tra kiểm thử kiểu dữ liệu và linter
npm run lint

# 4. Chạy bộ kiểm thử tự động
npm test

# 5. Biên dịch đóng gói sản phẩm
npm run build
```

Mở trình duyệt tại địa chỉ: `http://localhost:5173/` để trải nghiệm trực tiếp 3 phương án A/B/C.