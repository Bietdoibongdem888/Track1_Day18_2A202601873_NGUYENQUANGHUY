# Track 1 — Day 18: Multiple Prototypes — Human–AI Design

## 1. Thông tin cá nhân và nhóm

**Họ và tên:** Nguyễn Quang Huy<br>
**Mã học viên (MHV):** `2A202601873`<br>
**Vai trò chính:** Primary Owner Option A, Shared Prototype Architecture & Technical Integration

### Thành viên nhóm (Team of 2 Members)
- **Nguyễn Quang Huy** — MHV: `2A202601873` (Chịu trách nhiệm chính Option A + Kiến trúc chung + Tích hợp kỹ thuật)
- **Lăng Thị Phương Huế** — MHV: `2A202601915` (Chịu trách nhiệm chính Option B + Thiết kế tương tác Human–AI + Thử nghiệm)
- **Option C:** Đồng phát triển và chịu trách nhiệm chung bởi cả hai thành viên.

### Phân định Rõ ràng về Case & Bối cảnh
- **VLearn Lab Case (Gốc từ Day 17):** `Case B — AI Notes: Personal Learning Notes`
- **Product/Prototype Concept:** `VLearn AI Study Assistant — Smart Lecture Notes & Learning Companion`
- **Synthetic Prototype Content Fixture:** `Distributed Systems — Raft vs. Paxos Consensus Algorithms` (Nội dung bài giảng mẫu để thử nghiệm tương tác A/B/C)
- **Authoritative Day 17 Repository:** [`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy)

---

## 2. Day 17 Evidence Continuity & Hypothesis Problem

### Day 17 Source-Documented Evidence
Từ 2 cuộc phỏng vấn thực tế tại Day 17 (`README.md`, `interview/note.md`), nhóm trích xuất được các sự kiện và phát biểu nguyên văn:
- **Learner A (Coursera - Laptop):** Dùng điện thoại chụp 8 ảnh slide màn hình để lưu nhanh công thức toán; ảnh lưu lẫn với ảnh đi chơi cá nhân; khi làm bài tập tối Chủ nhật phải mất **5 phút** lướt tìm mỏi mắt; gặp phần khó tua video 3 lần không hiểu nên bỏ qua luôn không ghi chép.
  > Exact Quote: *"Mình lười gõ lại công thức toán lắm, nên lấy điện thoại chụp cho nhanh. Nhưng mà chụp xong để trong album ảnh chung với ảnh đi chơi, giờ muốn tìm lại để làm bài tập thì phải lướt tìm mỏi mắt."*
- **Learner B (VLearn - iPad):** Dùng Split-screen (Safari + GoodNotes) và bút Apple Pencil viết tay; tối nào cũng mở GoodNotes lướt qua từ vựng; màn hình chia đôi bị quá nhỏ khi xem bản đồ lớn nên phải liên tục tắt/bật split-screen phóng to rất lách cách.
  > Exact Quote: *"Vừa đọc vừa viết tay giúp mình nhớ từ vựng lâu hơn và tập trung hơn gõ phím rất nhiều. Nhưng màn hình iPad chia đôi bị nhỏ quá, mỗi lần muốn xem bản đồ hay bảng số liệu lớn là mình lại phải tắt split-screen đi phóng to lên rồi mới mở lại."*

### Evidence Tension (Sắc thái đối lập trong bằng chứng)
- Learner A trải qua nỗi đau chủ yếu ở khâu **phân tán và mất thời gian truy xuất lại** (retrieval & fragmentation pain).
- Learner B có thói quen ôn tập rất kỷ luật hàng đêm, nhưng trải qua nỗi đau ở khâu **không gian màn hình nhỏ và thao tác chuyển đổi ứng dụng** (interaction & context-switching friction).
- Điều này củng cố việc nhóm xây dựng 3 phương án A/B/C với các mức độ can thiệp AI khác nhau để phục vụ các nhóm thói quen học tập khác nhau.

### Hypothesis Problem Statement (Chuẩn hóa từ Pain Hypothesis B của Day 17)

> **Khi** tự học một bài học trực tuyến mới hoặc dùng lại tài liệu bài học cũ để làm bài tập / ôn thi,<br>
> **người học trực tuyến chủ động (Active Learner)** gặp khó khăn trong việc tìm kiếm, xâu chuỗi và ôn tập lại các kiến thức cốt lõi và câu hỏi phát sinh<br>
> **vì** các ghi chú viết vội và ảnh chụp màn hình bị lưu trữ phân tán, lộn xộn trong thiết bị và mất đi ngữ cảnh bài học gốc,<br>
> **dẫn đến** tốn nhiều thời gian tra cứu khi làm bài tập hoặc bỏ xó tài liệu không bao giờ xem lại.

### Five Problem Components
- **User:** Active Online Learner — Học viên trực tuyến chủ động ghi chép, chụp màn hình, lưu dấu vết học tập.
- **Situation:** Đang tự học bài giảng trực tuyến hoặc ôn tập chuẩn bị làm bài tập / bài thi.
- **Job:** Lưu lại và dễ dàng truy xuất các ý chính, công thức và thắc mắc chưa hiểu (learning traces) kèm ngữ cảnh bài giảng để ôn tập hiệu quả.
- **Barrier:** Ghi chú/ảnh chụp bị phân tán ở nhiều ứng dụng, lộn xộn, thiếu liên kết ngữ cảnh bài giảng gốc.
- **Consequence:** Mất 5+ phút lục lọi tìm kiếm, nản lòng bỏ cuộc hoặc bỏ xó kiến thức đã lưu.

### Still Unproven
- Liệu người học có duy trì thói quen rà soát và xác nhận bản ghi chú do AI tạo ra ngay sau buổi học khi đang mệt mỏi về nhận thức (cognitive fatigue)?
- Mức độ tin cậy của sinh viên đối với các trích dẫn đối chiếu (grounded citations) của AI khi gặp bài toán phức tạp.
- Người học sẵn sàng đánh đổi bao nhiêu phần trăm quyền kiểm soát thủ công để lấy sự tiện lợi của AI tự động.
- Liệu hành vi quan sát trên 2 người học Day 17 có phản ánh đúng cho toàn bộ cộng đồng người học trực tuyến hay không.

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
