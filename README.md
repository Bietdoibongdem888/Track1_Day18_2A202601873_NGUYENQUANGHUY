# Track 1 — Day 18: Multiple Prototypes — Human–AI Design

## 1. Thông tin cá nhân và nhóm

**Họ và tên:** Nguyễn Quang Huy<br>
**Mã học viên (MHV):** `2A202601873`<br>
**Vai trò chính:** Primary Owner Option A, Shared Prototype Architecture, Technical Integration & Session 1 Facilitator

### Thành viên nhóm (Team of 2 Members)
- **Nguyễn Quang Huy** — MHV: `2A202601873` (Chịu trách nhiệm chính Option A + Kiến trúc chung + Tích hợp kỹ thuật + Facilitator Session 1)
- **Lăng Thị Phương Huế** — MHV: `2A202601915` (Chịu trách nhiệm chính Option B + Thiết kế tương tác Human–AI + Facilitator Session 2)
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

---

## 3. Three Solution Options (70% Shared Shell)

Cả 3 phương án đều dùng chung 100% bối cảnh, nhiệm vụ và bộ dữ liệu transcript mẫu (§1.1 đến §3.2) nhưng khác biệt căn bản về cơ chế tương tác:

| Phương án | Cơ chế giải pháp (Solution Mechanism) | Mức độ tự chủ AI (AI Agency) | Đánh đổi chính (Main Trade-off) |
|---|---|---|---|
| **Option A: User-Led Manual Assist**<br>*(Owner: Nguyễn Quang Huy)* | Người học tự duyệt phân đoạn bài giảng, tự gõ ghi chú và chỉ gọi AI hỗ trợ tóm tắt hoặc tạo flashcard khi bấm nút cho đoạn cụ thể. | `ASK / DON'T ACT`<br>(AI thụ động, chỉ chạy khi được yêu cầu rõ ràng) | Kiểm soát tối đa, loại bỏ hoàn toàn nội dung không mong muốn ↔ Tốn nhiều công sức thao tác thủ công. |
| **Option B: Human + AI Co-Creation**<br>*(Owner: Lăng Thị Phương Huế)* | AI tự động đề xuất bản thảo ban đầu nhưng gắn chip dẫn nguồn (§1.1, §2.3) và điểm tin cậy; người học cùng AI rà soát, lọc ý và duyệt từng mục trước khi đưa vào bài. | `ACT to suggest / ASK before committing`<br>(AI gợi ý sẵn, người duyệt trước khi chốt) | Cân bằng tốc độ cao và độ tin cậy trích xuất ↔ Đòi hỏi người học phải tập trung rà soát từng dòng. |
| **Option C: Autonomous AI Study Kit**<br>*(Joint Ownership: Huy & Huế)* | AI tự động phân tích và tạo trọn gói bộ tóm tắt + flashcard ngay khi mở bài học, đi kèm Bảng kiểm toán Diff Audit và nút 1-Click Rollback về bản gốc. | `ACT`<br>(AI chủ động khởi tạo toàn bộ tài liệu) | Tốc độ tức thì, không tốn công gõ ↔ Rủi ro thiên kiến tự động hóa (Automation bias) nếu lười kiểm tra diffs. |

---

## 4. Kết quả Kiểm thử Người dùng Thực tế (Real User Testing & Empirical Synthesis)

Nhóm đã hoàn thành 3 phiên kiểm thử thực địa độc lập với 3 người học thật, áp dụng quy trình Counterbalancing xoay vòng:

```text
Session 1 (Cao Các Tường — 2A202601236, Facilitator: Nguyễn Quang Huy):   A → 🔄 → B → 🔄 → C  ⇒ Chọn Option B (Rank: B > A > C)
Session 2 (Đinh Lê Quỳnh Phương — 2A202601865, Facilitator: Lăng Thị Phương Huế): B → 🔄 → C → 🔄 → A  ⇒ Chọn Option C (Rank: C > B > A)
Session 3 (Đặng Đức Hòa — 2A202601351, Facilitator: Huy & Huế):          C → 🔄 → A → 🔄 → B  ⇒ Chọn Option B (Rank: B > A > C)
```

### Bài học Thực nghiệm Cốt lõi (Key Empirical Insights):
1. **Phân bố lựa chọn:** Option B được chọn bởi 2/3 tester (Tường, Hòa) nhờ sự cân bằng tối ưu giữa việc giảm tải soạn thảo và giữ vững quyền làm chủ nhận thức (*"bấm duyệt từng mục giúp tôi vừa đọc vừa học được luôn"*). Option C được chọn bởi 1/3 tester (Phương) nhờ ưu thế tốc độ sát ngày thi kết hợp Bảng Diff Audit trực quan. Option A không được ai chọn vì chi phí nghĩ câu lệnh quá tốn sức (*"phải tự nghĩ câu lệnh thì hơi tốn công"*).
2. **Cơ chế Niềm tin (Trust Mechanism):** Niềm tin vào AI không đến từ sự tự chủ mà đến từ **Tính minh bạch** (Trích dẫn mở ra đúng dòng bài giảng), **Khả năng rà soát** (Diff Audit) và **Tính khả đảo** (Nút Rollback hủy thay đổi tức thì).
3. **Ranh giới tương tác Human–AI:** AI được ủy quyền soạn thảo thô và trích xuất ý chính; Con người bắt buộc giữ quyền phê duyệt từng hạt (Granular per-item review) và ra quyết định cuối cùng.

### Duy nhất 01 Thay đổi Thiết kế Tiếp theo (ONE NEXT CHANGE):
> **Tích hợp "Bản xem trước Khác biệt Thu nhỏ theo từng Gợi ý" (Per-Suggestion Compact Diff Preview) vào khung làm việc Co-Creation của Option B:** Mỗi thẻ gợi ý hiển thị trực tiếp phần văn bản được AI thêm (xanh) hoặc rút gọn (đỏ) so với đoạn transcript gốc, giúp người học kiểm toán tức thì trong vài giây mà không bị ngợp như Bảng Diff toàn màn hình.

---

## 5. Danh mục Hồ sơ Dự án (Project Documentation Directory)

- **Thiết kế chi tiết 3 Phương án:** [`three-option-design-sheet.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/three-option-design-sheet.md)
- **Hồ sơ Session 1 (Cao Các Tường):** [`prototype-feedback-note.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/prototype-feedback-note.md)
- **Hồ sơ Session 2 (Đinh Lê Quỳnh Phương):** [`docs/feedback-hue.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/feedback-hue.md)
- **Hồ sơ Session 3 (Đặng Đức Hòa):** [`docs/feedback-tester3.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/feedback-tester3.md)
- **Tổng hợp & Phân tích Đa phiên:** [`group-feedback-synthesis.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/group-feedback-synthesis.md)
- **Kế hoạch & Kịch bản Kiểm thử:** [`test-plan.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/test-plan.md)
- **Báo cáo Thẩm định 5 Gate:** [`docs/gate-audit.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/gate-audit.md)
- **Phân công Đóng góp:** [`docs/contribution.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/contribution.md)
- **Nhật ký AI (Nguyễn Quang Huy):** [`ai-support-log.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/ai-support-log.md)
- **Nhật ký AI (Lăng Thị Phương Huế):** [`docs/ai-support-log-hue.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/ai-support-log-hue.md)

---

## 6. Hướng dẫn chạy ứng dụng Prototype (Run Instructions)

```bash
# 1. Cài đặt các thư viện phụ thuộc
npm install

# 2. Chạy môi trường phát triển (Dev Server)
npm run dev

# 3. Kiểm tra kiểu dữ liệu và linter
npm run lint

# 4. Chạy bộ kiểm thử tự động
npm test

# 5. Biên dịch đóng gói sản phẩm
npm run build
```

Mở trình duyệt tại địa chỉ: `http://localhost:5173/` để trải nghiệm trực tiếp 3 phương án A/B/C.
