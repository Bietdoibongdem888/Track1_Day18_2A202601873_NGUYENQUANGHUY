# Track 1 — Day 18: Multiple Prototypes — Human–AI Design

> **VLearn Lab Submission:** Trải nghiệm đa mẫu thử nghiệm (Multiple Prototypes) — Thiết kế Tương tác Người và AI (Human–AI Interaction Design).

---

## Submission Quick Links (Truy cập Nhanh Hồ sơ Nộp bài)

| Tài liệu cốt lõi (Official Deliverables) | Đường dẫn tệp (Repository Path) | Nội dung tóm lược |
|---|---|---|
| 📋 **Three-Option Design Sheet** | [`three-option-design-sheet.md`](./three-option-design-sheet.md) | Phân tích chi tiết 3 phương án A/B/C, Ma trận Quyết định Human–AI & Distance Check |
| 🔗 **Prototype Access & Run Guide** | [`prototype-link.md`](./prototype-link.md) | Hướng dẫn chạy Micro-prototype React + Vite + TypeScript trên môi trường phát triển |
| 📝 **Personal Feedback Note (Huy)** | [`prototype-feedback-note.md`](./prototype-feedback-note.md) | Hồ sơ phiên kiểm thử Session 1 (Cao Các Tường — `2A202601236`, Facilitator: Huy) |
| 📝 **Feedback Note (Huế)** | [`docs/feedback-hue.md`](./docs/feedback-hue.md) | Hồ sơ phiên kiểm thử Session 2 (Đinh Lê Quỳnh Phương — `2A202601865`, Facilitator: Huế) |
| 📝 **Feedback Note (Session 3)** | [`docs/feedback-tester3.md`](./docs/feedback-tester3.md) | Hồ sơ phiên kiểm thử Session 3 (Đặng Đức Hòa — `2A202601351`, Facilitator: Huy & Huế) |
| 📊 **Group Feedback Synthesis** | [`group-feedback-synthesis.md`](./group-feedback-synthesis.md) | Ma trận tổng hợp đa phiên, Ranh giới Human–AI & Duy nhất 01 Next Change |
| 🤖 **AI Support Log (Huy)** | [`ai-support-log.md`](./ai-support-log.md) | Nhật ký minh bạch sử dụng AI cá nhân của Nguyễn Quang Huy |
| 🤖 **AI Support Log (Huế)** | [`docs/ai-support-log-hue.md`](./docs/ai-support-log-hue.md) | Nhật ký minh bạch sử dụng AI cá nhân của Lăng Thị Phương Huế |
| 🛡️ **Five-Gate Audit Report** | [`docs/gate-audit.md`](./docs/gate-audit.md) | Báo cáo kiểm toán thẩm định 5 Cổng Chất lượng (Gate 1 đến Gate 5) |
| 👥 **Team Contribution Matrix** | [`docs/contribution.md`](./docs/contribution.md) | Bảng phân công trách nhiệm và đóng góp của từng thành viên |

---

## 1. Thông tin cá nhân và nhóm

- **Họ và tên:** Nguyễn Quang Huy
- **Mã học viên (MHV):** `2A202601873`
- **Vai trò cá nhân:** Primary Owner Option A (User-Led Manual Assist), Shared Prototype Architecture, Technical Integration & Session 1 Facilitator

### Thành viên nhóm (Team Roster):
- **Nguyễn Quang Huy** — MHV: `2A202601873` (Chủ quản Option A + Kiến trúc chung + Tích hợp kỹ thuật + Điều phối Session 1)
- **Lăng Thị Phương Huế** — MHV: `2A202601915` (Chủ quản Option B + Thiết kế tương tác Human–AI + Điều phối Session 2)
- **Option C:** Đồng phát triển và chịu trách nhiệm chung bởi cả hai thành viên.

> [!NOTE]
> **Team Size Arrangement:** Dự án được thực hiện bởi nhóm 2 thành viên theo phân bổ thực tế trên lớp. Phiên kiểm thử thứ ba (Session 3 với bạn Đặng Đức Hòa) được đồng điều phối bởi cả hai thành viên (Huy & Huế) để đảm bảo đủ 3 bộ dữ liệu thực nghiệm độc lập theo đúng yêu cầu học thuật.

### Phân định Case & Bối cảnh:
- **VLearn Lab Case (Kế thừa từ Day 17):** `Case B — AI Notes: Personal Learning Notes`
- **Product/Prototype Concept:** `VLearn AI Study Assistant — Smart Lecture Notes & Learning Companion`
- **Synthetic Content Fixture:** `Distributed Systems — Raft vs. Paxos Consensus Algorithms` (Bài giảng mẫu về Thuật toán đồng thuận trong Hệ phân tán)
- **Authoritative Day 17 Source:** [`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy)

---

## 2. Hypothesis Problem

### Day 17 Source-Documented Evidence:
Từ 2 cuộc phỏng vấn thực tế tại Day 17 (`README.md`, `interview/note.md`), nhóm trích xuất các dữ liệu quan sát và phát biểu nguyên văn:
- **Learner A (Coursera - Laptop):** Dùng điện thoại chụp 8 ảnh slide màn hình để lưu nhanh công thức toán; ảnh lưu lẫn với ảnh cá nhân; khi làm bài tập tối Chủ nhật phải mất **5 phút** lướt tìm mỏi mắt; gặp phần khó tua video 3 lần không hiểu nên bỏ qua luôn không ghi chép.
  > Exact Quote: *"Mình lười gõ lại công thức toán lắm, nên lấy điện thoại chụp cho nhanh. Nhưng mà chụp xong để trong album ảnh chung với ảnh đi chơi, giờ muốn tìm lại để làm bài tập thì phải lướt tìm mỏi mắt."*
- **Learner B (VLearn - iPad):** Dùng Split-screen (Safari + GoodNotes) và bút viết tay; tối nào cũng mở GoodNotes lướt qua từ vựng; màn hình chia đôi bị quá nhỏ khi xem bản đồ lớn nên phải liên tục tắt/bật split-screen phóng to rất lách cách.
  > Exact Quote: *"Vừa đọc vừa viết tay giúp mình nhớ từ vựng lâu hơn và tập trung hơn gõ phím rất nhiều. Nhưng màn hình iPad chia đôi bị nhỏ quá, mỗi lần muốn xem bản đồ hay bảng số liệu lớn là mình lại phải tắt split-screen đi phóng to lên rồi mới mở lại."*

### Hypothesis Problem Statement (5 Thành phần Chuẩn hóa):
> **Khi** tự học một bài học trực tuyến mới hoặc dùng lại tài liệu bài học cũ để làm bài tập / ôn thi,<br>
> **người học trực tuyến chủ động (Active Learner)** gặp khó khăn trong việc tìm kiếm, xâu chuỗi và ôn tập lại các kiến thức cốt lõi và câu hỏi phát sinh<br>
> **vì** các ghi chú viết vội và ảnh chụp màn hình bị lưu trữ phân tán, lộn xộn trong thiết bị và mất đi ngữ cảnh bài học gốc,<br>
> **dẫn đến** tốn nhiều thời gian tra cứu khi làm bài tập hoặc bỏ xó tài liệu không bao giờ xem lại.

- **User:** Active Online Learner (Học viên trực tuyến chủ động ghi chép, chụp màn hình, lưu dấu vết học tập).
- **Situation:** Đang tự học bài giảng trực tuyến hoặc ôn tập chuẩn bị làm bài tập / bài thi.
- **Job:** Lưu lại và dễ dàng truy xuất các ý chính, công thức và thắc mắc chưa hiểu (learning traces) kèm ngữ cảnh bài giảng để ôn tập hiệu quả.
- **Barrier:** Ghi chú/ảnh chụp bị phân tán ở nhiều ứng dụng, lộn xộn, thiếu liên kết ngữ cảnh bài giảng gốc.
- **Consequence:** Mất 5+ phút lục lọi tìm kiếm, nản lòng bỏ cuộc hoặc bỏ xó kiến thức đã lưu.

---

## 3. Three Solution Options (70% Shared Shell)

Cả 3 phương án đều dùng chung 100% bối cảnh, nhiệm vụ và bộ dữ liệu transcript mẫu (§1.1 đến §3.2) nhưng khác biệt căn bản về cơ chế tương tác và mức độ tự chủ AI:

| Phương án | Cơ chế giải pháp (Solution Mechanism) | Mức độ tự chủ AI (AI Agency) | Đánh đổi chính (Main Trade-off) |
|---|---|---|---|
| **Option A: User-Led Manual Assist**<br>*(Owner: Nguyễn Quang Huy)* | Người học tự duyệt phân đoạn bài giảng, tự gõ ghi chú và chỉ gọi AI hỗ trợ tóm tắt hoặc tạo flashcard khi bấm nút cho đoạn cụ thể. | `ASK / DON'T ACT`<br>(AI thụ động, chỉ chạy khi được yêu cầu rõ ràng) | Kiểm soát tối đa, loại bỏ hoàn toàn nội dung không mong muốn ↔ Tốn nhiều công sức thao tác thủ công và nghĩ prompt. |
| **Option B: Human + AI Co-Creation**<br>*(Owner: Lăng Thị Phương Huế)* | AI tự động đề xuất bản thảo ban đầu nhưng gắn chip dẫn nguồn (§1.1, §2.3) và điểm tin cậy; người học cùng AI rà soát, lọc ý, xem Compact Diff và duyệt từng mục trước khi đưa vào bài. | `ACT to suggest / ASK before committing`<br>(AI gợi ý sẵn, người duyệt trước khi chốt) | Cân bằng tốc độ cao và độ tin cậy trích xuất ↔ Đòi hỏi người học phải tập trung rà soát từng dòng. |
| **Option C: Autonomous AI Study Kit**<br>*(Joint Ownership: Huy & Huế)* | AI tự động phân tích và tạo trọn gói bộ tóm tắt + flashcard ngay khi mở bài học, đi kèm Bảng kiểm toán Diff Audit và nút 1-Click Rollback về bản gốc. | `ACT`<br>(AI chủ động khởi tạo toàn bộ tài liệu) | Tốc độ tức thì, không tốn công gõ ↔ Rủi ro thiên kiến tự động hóa (Automation bias) và ngợp thông tin nếu không rà soát Diff. |

---

## 4. Đóng góp của tôi trong nhóm

Trong dự án này, **Nguyễn Quang Huy** đảm nhận các phần việc cụ thể:

1. **Chủ quản Option A (User-Led Manual Assist):** Trực tiếp thiết kế và lập trình luồng làm việc người học tự chủ, cơ chế gọi AI trợ giúp theo yêu cầu (On-demand) và bảng ghi chú cá nhân.
2. **Thiết kế Kiến trúc Prototype chung (Shared Architecture):** Thiết lập cấu trúc dự án React 18 + Vite + TypeScript, cấu hình Design Tokens Dark Glassmorphism, xây dựng 70% Shared Shell và kiểm soát khả năng tiếp cận theo định hướng WCAG 2.1 AA.
3. **Cài đặt Cơ chế Reset Scenario toàn cục:** Lập trình nút **🔄 Reset Scenario** sử dụng kỹ thuật `resetKey` unmount component để dọn sạch hoàn toàn bộ nhớ cache giữa các phiên thử nghiệm, đảm bảo không có rò rỉ dữ liệu.
4. **Đồng phát triển Option C:** Cùng bạn Huế xây dựng Bảng kiểm toán Diff Audit Console và nút 1-Click Rollback để bảo vệ quyền kiểm soát tối cao của người học.
5. **Thực hiện Điều phối Thực nghiệm Session 1:** Trực tiếp điều phối phiên kiểm thử với bạn Cao Các Tường (`2A202601236`) theo thứ tự `A → B → C`, ghi chép trung thực dữ liệu vào [`prototype-feedback-note.md`](./prototype-feedback-note.md).
6. **Đồng điều phối Session 3 & Tổng hợp Nhóm:** Cùng bạn Huế điều phối Session 3 với bạn Đặng Đức Hòa (`2A202601351`), xây dựng Ma trận tổng hợp đa phiên và chốt quyết định thiết kế *Per-Suggestion Compact Diff Preview*.
7. **Đảm bảo Chất lượng Kỹ thuật (Technical QA):** Thiết lập bộ kiểm thử tự động `test/contract.test.mjs`, cấu hình linter TypeScript và chạy build production đạt 100% không lỗi.

---

## 5. Prototype Feedback

Nhóm đã hoàn thành 3 phiên kiểm thử thực địa độc lập với 3 người học thật, áp dụng quy trình Counterbalancing xoay vòng để giảm thiểu sai số thứ tự:

```text
Session 1 (Cao Các Tường — 2A202601236, Facilitator: Nguyễn Quang Huy):   A → 🔄 → B → 🔄 → C  ⇒ Chọn Option B (Rank: B > A > C)
Session 2 (Đinh Lê Quỳnh Phương — 2A202601865, Facilitator: Lăng Thị Phương Huế): B → 🔄 → C → 🔄 → A  ⇒ Chọn Option C (Rank: C > B > A)
Session 3 (Đặng Đức Hòa — 2A202601351, Facilitator: Huy & Huế):          C → 🔄 → A → 🔄 → B  ⇒ Chọn Option B (Rank: B > A > C)
```

### Bài học Thực nghiệm Cốt lõi (Key Empirical Insights):
1. **Phân bố lựa chọn:** Option B được chọn bởi 2/3 tester (Tường, Hòa) nhờ sự cân bằng tối ưu giữa việc giảm tải soạn thảo và giữ vững quyền làm chủ nhận thức (*"bấm duyệt từng mục giúp tôi vừa đọc vừa học được luôn"*). Option C được chọn bởi 1/3 tester (Phương) nhờ ưu thế tốc độ sát ngày thi kết hợp Bảng Diff Audit trực quan. Option A không được ai chọn làm phương án số 1 vì chi phí nghĩ câu lệnh quá tốn sức (*"phải tự nghĩ câu lệnh thì hơi tốn công"*).
2. **Cơ chế Niềm tin (Trust Mechanism):** Niềm tin vào AI không đến từ sự tự chủ mà đến từ **Tính minh bạch** (Trích dẫn mở ra đúng dòng bài giảng), **Khả năng rà soát** (Diff Audit) và **Tính khả đảo** (Nút Rollback hủy thay đổi tức thì).
3. **Ranh giới tương tác Human–AI:** AI được ủy quyền soạn thảo thô và trích xuất ý chính; Con người bắt buộc giữ quyền phê duyệt từng hạt (Granular per-item review) và ra quyết định cuối cùng.

### Duy nhất 01 Thay đổi Thiết kế Tiếp theo (ONE NEXT CHANGE):
> **Tích hợp "Bản xem trước Khác biệt Thu nhỏ theo từng Gợi ý" (Per-Suggestion Compact Diff Preview) vào khung làm việc Co-Creation của Option B:** Mỗi thẻ gợi ý hiển thị trực tiếp phần văn bản được AI thêm ([+] highlight xanh) hoặc cô đọng/lược bỏ ([-] highlight đỏ) so với đoạn transcript gốc kèm nhãn văn bản tường minh, giúp người học kiểm toán tức thì trong vài giây mà không bị ngợp như Bảng Diff toàn màn hình.

*Chi tiết tổng hợp đầy đủ xem tại:* [`group-feedback-synthesis.md`](./group-feedback-synthesis.md)

---

## 6. AI Support Log

Bản tóm lược phản tư sử dụng AI cá nhân của **Nguyễn Quang Huy**:

- **AI đã giúp tôi ở đâu:** Hỗ trợ phân tích yêu cầu Master Prompt Day 18; brainstorm và rà soát tính khác biệt thực chất (Distance Check) giữa A/B/C; tạo dữ liệu mẫu bài giảng phân đoạn chất lượng cao; hỗ trợ lập trình React/CSS cho Option A, Compact Diff và cơ chế Reset toàn cục.
- **AI sai hoặc hạn chế ở đâu:** AI ban đầu có xu hướng tự động hóa cả Option A làm mất tính chất User-Led; có xu hướng bịa đặt trích dẫn tester giả để làm đẹp báo cáo; và cơ chế reset gợi ý ban đầu không dọn sạch bộ nhớ cache.
- **Tôi đã tự sửa / quyết định lại điều gì:** Kiên quyết giữ Option A ở chế độ `ASK / DON'T ACT`; thiết lập cơ chế `resetKey` unmount component để xóa sạch dữ liệu phiên cũ; áp dụng nguyên tắc *No Fake Evidence* trên toàn bộ tài liệu nghiên cứu; và cùng bạn Huế đưa ra quyết định tích hợp *Compact Diff Preview* trực tiếp vào từng thẻ của Option B.

*Chi tiết nhật ký xem tại:* [`ai-support-log.md`](./ai-support-log.md) (và của bạn Huế tại [`docs/ai-support-log-hue.md`](./docs/ai-support-log-hue.md)).

---

## 7. Hướng dẫn chạy ứng dụng Prototype (Run Instructions)

```bash
# 1. Cài đặt các thư viện phụ thuộc
npm install

# 2. Chạy môi trường phát triển (Dev Server)
npm run dev

# 3. Kiểm tra kiểu dữ liệu và linter
npm run lint

# 4. Chạy bộ kiểm thử hợp đồng tự động
npm test

# 5. Biên dịch đóng gói sản phẩm
npm run build
```

Mở trình duyệt tại địa chỉ: `http://localhost:5173/` để trải nghiệm trực tiếp 3 phương án A/B/C.
