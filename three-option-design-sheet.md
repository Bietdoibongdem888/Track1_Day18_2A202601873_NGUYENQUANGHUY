# Three-Option Design Sheet — Human–AI Interaction

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design
**Team Members:**
- Nguyễn Quang Huy (MHV: `2A202601873`) — Primary Owner: Option A & Prototype Architecture
- Lăng Thị Phương Huế (MHV: `2A202601915`) — Primary Owner: Option B & Human–AI Decision Design
- Option C: Joint Ownership (Nguyễn Quang Huy & Lăng Thị Phương Huế)

**Case Continuity:**
- **VLearn Lab Case:** `Case B — AI Notes: Personal Learning Notes` (Tiếp nối trực tiếp từ Day 17)
- **Product/Prototype Concept:** `VLearn AI Study Assistant — Smart Lecture Notes & Learning Companion`
- **Synthetic Content Fixture:** `Distributed Systems — Raft vs. Paxos Consensus Algorithms` (Chuyên đề dùng để kiểm thử tương tác A/B/C)

---

## 1. Day 17 Source Continuity & Evidence Snapshot

### Day 17 Source Artifacts
- **Day 17 Repository:** [`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy) (Branch: `main`)
- **Core Source Files:**
  - `README.md` (Báo cáo Lab Day 17: Finding and Validating Pain Points — Chặng 1 đến Chặng 4)
  - `interview/note.md` (Biên bản phân tích chi tiết cuộc phỏng vấn 1 & 2)
  - `interview/recording-link.md` (Thư mục lưu trữ bản ghi âm phỏng vấn thực tế)

### Evidence Snapshot Table (Từ 2 buổi phỏng vấn thực tế Day 17)

| Source / Participant | Observed / Reported Behavior from Day 17 Source | Team Interpretation | Relevance to Hypothesis |
|---|---|---|---|
| **Learner A (KH-01)**<br>*(Đinh Lê Quỳnh Phương - Laptop / Coursera)* | - Học bài Data Science 45 phút trên laptop.<br>- Dùng điện thoại chụp 8 ảnh slide màn hình laptop để tránh chuyển tab.<br>- Tua video 3 lần khi gặp thuật toán hồi quy khó hiểu, không hiểu nên bỏ qua luôn không ghi chép.<br>- Ảnh slide lưu lẫn lộn với ảnh đi chơi/ăn uống trong album điện thoại.<br>- Khi làm bài tập tối Chủ nhật, mất **5 phút** lướt tìm mỏi mắt trong album ảnh. | Thao tác chụp ảnh lưu trữ ban đầu diễn ra nhanh, nhưng việc lưu trữ phân tán không ngữ cảnh tạo ra ma sát lớn ở khâu tìm kiếm và ôn tập lại. | **Ủng hộ mạnh mẽ Giả thuyết Pain B:** Nỗi đau chính nằm ở khâu tìm kiếm và liên kết lại ngữ cảnh bài học cũ. |
| **Learner B (TH-02)**<br>*(Cao Các Tường - iPad / VLearn)* | - Học bài đọc Comprehension trên VLearn bằng iPad trong 30-40 phút.<br>- Dùng tính năng chia đôi màn hình (Split-screen): Safari + GoodNotes, viết tay bằng Apple Pencil.<br>- Tối nào trước khi đi ngủ cũng mở lại GoodNotes lướt qua từ vựng.<br>- Màn hình chia đôi bị quá nhỏ khi xem bản đồ/bảng số liệu lớn $\rightarrow$ phải tắt split-screen phóng to rồi mở lại viết tiếp. | Người học có thói quen ôn tập rất kỷ luật và app đã tự lưu theo ngày, nhưng gặp ma sát lớn về không gian hiển thị và thao tác chuyển đổi ứng dụng lúc học. | **Làm rõ sắc thái (Nuanced / Tension):** Nỗi đau phân tán lưu trữ không đồng đều ở mọi đối tượng; người có quy trình viết tay bài bản quan tâm nhiều hơn đến trải nghiệm ghi chép không gián đoạn. |

### Exact Source Quotes from Day 17
1. **Learner A:**
   > *"Mình lười gõ lại công thức toán lắm, nên lấy điện thoại chụp cho nhanh."*
   > *"Chụp xong để trong album ảnh chung với ảnh đi chơi, giờ muốn tìm lại để làm bài tập thì phải lướt tìm mỏi mắt."*
   > *"Tự học một mình cũng chả biết hỏi ai ngay, ghi lại thắc mắc cũng chẳng để làm gì nên thôi học tiếp."*
2. **Learner B:**
   > *"Vừa đọc vừa viết tay giúp mình nhớ từ vựng lâu hơn và tập trung hơn gõ phím rất nhiều."*
   > *"Màn hình iPad chia đôi bị nhỏ quá, mỗi lần muốn xem bản đồ hay bảng số liệu lớn là mình lại phải tắt split-screen đi phóng to lên rồi mới mở lại."*
   > *"Tối nào trước khi đi ngủ mình cũng mở iPad ra lướt qua một lượt... thói quen bắt buộc để không bị quên."*

### Evidence Tension & Nuance Analysis
Bằng chứng Day 17 cho thấy hai luồng trải nghiệm khác nhau:
- **Learner A:** Thể hiện rõ rệt nỗi đau **phân tán / truy xuất / mất ngữ cảnh** (fragmentation & retrieval pain).
- **Learner B:** Đã có thói quen ôn tập cố định hàng đêm, nhưng gặp ma sát ở **thao tác chuyển đổi công cụ / không gian màn hình nhỏ** (interaction & context-switching friction).
- *Kết luận:* Không có một giải pháp đơn lẻ nào phù hợp cho mọi người học. Cần phát triển 3 phương án A/B/C với các cấp độ tự chủ AI khác nhau (từ hoàn toàn làm chủ đến đồng sáng tạo và tự động hóa có kiểm toán) để kiểm chứng sự đánh đổi thực tế.

---

## 2. Hypothesis Problem Statement (Gốc từ Day 17 Pain Hypothesis B)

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

### Evidence Supporting the Hypothesis
1. Hành vi chụp ảnh màn hình điện thoại được sử dụng như một workaround phổ biến để lưu nhanh công thức phức tạp.
2. Tài liệu học tập bị lưu lẫn với ảnh cá nhân, gây mất thời gian tìm kiếm (>5 phút khi làm bài tập lớn).
3. Thao tác chia đôi màn hình gây gián đoạn luồng tập trung khi gặp biểu đồ lớn.
4. Nhu cầu ôn tập lại là có thật (Learner B ôn tập hàng đêm, Learner A mở lại khi làm bài tập cuối tuần).

### Still Unproven
- Liệu người học có duy trì thói quen rà soát và xác nhận bản ghi chú do AI tạo ra ngay sau buổi học khi đang mệt mỏi về nhận thức (cognitive fatigue)?
- Mức độ tin cậy của sinh viên đối với các trích dẫn đối chiếu (grounded citations) của AI khi gặp bài toán phức tạp.
- Người học sẵn sàng đánh đổi bao nhiêu phần trăm quyền kiểm soát thủ công để lấy sự tiện lợi của AI tự động.
- Liệu hành vi quan sát trên 2 người học Day 17 có phản ánh đúng cho toàn bộ cộng đồng người học trực tuyến hay không.

---

## 3. Solution Parking Lot Traceability (Từ Day 17 sang Day 18)

| Day 17 Direction trong Solution Parking Lot | Chuyển hóa sang Day 18 Solution Option | Lý do lựa chọn cơ chế |
|---|---|---|
| **Hướng 3 & 4 (Không AI):** Notepad gắn timestamp bài giảng + Tự lưu slide chụp vào đúng bài học. | **Option A (User-Led Manual Assist)** | Cho phép người học tự kiểm soát 100% việc phân đoạn và ghi chép, chỉ gọi AI hỗ trợ tóm tắt hoặc tạo flashcard khi người dùng bấm nút on-demand (`ASK / DON'T ACT`). Phù hợp với người học thích tự chủ như Learner B. |
| **Hướng 1 & 2 (AI):** AI Notes trích xuất nội dung từ ảnh/slide + tạo tóm tắt có cấu trúc. | **Option B (Human + AI Co-Creation Workbench)** | AI tự động gợi ý bản thảo có cấu trúc ngay từ đầu, nhưng bắt buộc gắn chip dẫn nguồn (§1.1, §2.3) và điểm tin cậy (Certainty Score) để người học cùng AI rà soát và tinh chỉnh. Giải quyết triệt để nỗi đau mất ngữ cảnh của Learner A. |
| **Directive nguyên văn Day 17:** AI Notes tự động kết hợp dấu vết học tập tạo bản ghi chú hoàn chỉnh cho user duyệt. | **Option C (Autonomous Study Kit + Diff & Rollback)** | AI chủ động tạo trọn gói bộ tóm tắt + flashcard (`ACT`), nhưng trang bị Bảng kiểm toán thay đổi (Diff Audit Console) và nút 1-Click Rollback về bài giảng gốc để người học luôn giữ quyền quyết định tối cao. |

---

## 4. Shared Comparison Contract

Để đảm bảo kiểm thử công bằng và cô lập biến số tương tác Human–AI, cả 3 Option đều dùng chung 100% bối cảnh và bộ dữ liệu mẫu (Content Fixture):

| Shared Dimension | Decision |
|---|---|
| **Target User** | Active Online Learner (Học viên trực tuyến chủ động ghi chép, ôn tập) |
| **Situation** | Ôn tập cấp tốc từ bản ghi bài giảng kỹ thuật phức tạp (90 phút) |
| **Task** | Dùng từng phương án để tạo ra bộ ghi chú tóm tắt 3-4 ý chính và tối thiểu 2 thẻ flashcards chính xác theo bài giảng |
| **Desired Outcome** | Bộ tài liệu ôn thi chuẩn xác, đã được kiểm chứng nguồn gốc bài giảng |
| **Content Fixture** | Transcript chuẩn 7 phân đoạn (§1.1 đến §3.2) về Thuật toán đồng thuận Raft vs. Paxos |

---

## 5. Distinct Solution Options Overview

| Dimension | Option A (User-Led) | Option B (Co-Creation) | Option C (AI-First) |
|---|---|---|---|
| **Primary Owner** | Nguyễn Quang Huy (`2A202601873`) | Lăng Thị Phương Huế (`2A202601915`) | Joint Ownership (Huy & Huế) |
| **Solution Mechanism** | Manual Chunking & On-Demand AI Assist | Evidence Verification & Co-Creation Workbench | Autonomous Study Kit with Diff Audit & Rollback |
| **User does** | Tự chọn đoạn bài giảng, tự gõ ghi chú, quyết định thời điểm bấm gọi AI hỗ trợ | Duyệt bản thảo AI chuẩn bị, bật/tắt ý ghi chú, sửa câu từ, nhập prompt điều hướng cùng AI | Đọc bộ tài liệu AI tạo sẵn, kiểm tra Diff Audit Console, gắn cờ báo lỗi hoặc 1-Click Rollback |
| **AI does** | Ở trạng thái thụ động, chỉ tạo đề xuất khi được người dùng yêu cầu rõ ràng | Tự động tạo bản thảo sơ khởi kèm chip dẫn nguồn và điểm tin cậy; tinh chỉnh theo phản hồi | Tự động quét toàn bộ bài giảng và tạo trọn gói tóm tắt + flashcard ngay lập tức |
| **AI Trigger** | Explicit on-demand button click (`Yêu cầu AI tóm tắt / tạo thẻ`) | Tab switch / Page load tạo bản thảo sơ khởi + Nút tinh chỉnh Co-create | Immediate upon page load / Tab switch |
| **Main Trade-off** | Kiểm soát tối đa, không sợ AI làm sai ↔ Tốn công sức thao tác thủ công | Cân bằng tốc độ và độ tin cậy ↔ Đòi hỏi người học phải tập trung rà soát nguồn | Tốc độ tức thì, không tốn công gõ ↔ Rủi ro thiên kiến tự động hóa (Automation bias) |

---

## 6. Distance Check (Kiểm tra sự khác biệt thực chất)

### A differs from B because:
- **Initiation & Agency:** Ở Option A, AI hoàn toàn không có bất kỳ hành động nào cho đến khi người dùng bấm nút yêu cầu cho một đoạn cụ thể; ở Option B, AI tự động khởi tạo bản thảo ban đầu gồm tất cả các ý và thẻ flashcard kèm nhãn tin cậy.
- **Cognitive Workflow:** Option A là luồng làm việc "Bottom-Up" (tự xây dựng từng khối từ dưới lên), trong khi Option B là luồng "Top-Down Curating" (chắt lọc và tinh chỉnh từ trên xuống).

### B differs from C because:
- **Evidence Granularity vs. Speed:** Option B tập trung vào sự minh bạch vi mô (Micro-transparency: từng câu đều có chip dẫn nguồn §2.3 và điểm certainty score 65%-95% để người dùng bật/tắt); trong khi Option C hướng tới sự tiện lợi trọn gói (Macro-automation: tạo nguyên bộ Study Kit hoàn chỉnh).
- **Safety Mechanism:** Option B ngăn ngừa sai sót bằng cơ chế chủ động kiểm duyệt từng dòng (Line-by-line review); Option C phòng ngừa sai sót bằng Bảng kiểm toán thay đổi (Diff Log) và cơ chế khôi phục 1-Click Rollback.

### A differs from C because:
- **Extreme Contrast in AI Agency:** Option A đại diện cho mức độ tự chủ thấp nhất của AI (`ASK / DON'T ACT`), người dùng là người tạo tác chính; Option C đại diện cho mức độ tự chủ cao nhất (`ACT`), AI là người khởi tạo toàn bộ và người dùng chỉ đóng vai trò kiểm toán viên (Auditor).

---

## 7. Human–AI Design Pass (Phân tích 4 khía cạnh tương tác)

### 7.1 Expectation (Kỳ vọng & Giới hạn)
- **Option A:** Người học hiểu rõ AI chỉ là công cụ tra cứu khi được gọi. Hệ thống thông báo rõ: "AI chỉ hoạt động khi bạn bấm nút".
- **Option B:** Người học hiểu AI đưa ra bản phác thảo ban đầu mang tính tham khảo, độ tin cậy được thể hiện rõ theo thang điểm phần trăm.
- **Option C:** Người học hiểu AI đã tự động tổng hợp toàn bộ bài giảng và được cảnh báo cần kiểm tra lại qua Diff Console trước khi dùng đi thi.

### 7.2 Role & Agency (Phân định vai trò)
- **Option A:** User = Author & Commander, AI = Assistant on-demand. AI Agency = `ASK / DON'T ACT`.
- **Option B:** User = Editor-in-Chief, AI = Draft Co-Creator. AI Agency = `ACT to suggest / ASK before committing`.
- **Option C:** User = Auditor & Final Decider, AI = Autonomous Kit Producer. AI Agency = `ACT`.

### 7.3 Evidence & Uncertainty (Bằng chứng & Độ không chắc chắn)
- **Option A:** Bằng chứng hiển thị khi người dùng bấm xem toàn văn đoạn đang đọc.
- **Option B:** Bằng chứng gắn trực tiếp dạng Chip liên kết (`📍 Nguồn: §2.3`) kèm nhãn Certainty High/Medium/Low. Nhãn đỏ cảnh báo nếu câu có khả năng suy diễn sai.
- **Option C:** Bằng chứng thể hiện qua Diff Audit Log ghi lại nguồn trích xuất và thẻ gắn cờ báo lỗi (`Flag Error`).

### 7.4 Control & Recovery (Quyền kiểm soát & Phục hồi)
- **Option A:** Preview trước khi chấp nhận, hủy bỏ đề xuất AI bất kỳ lúc nào, tự xóa hoặc sửa ghi chú.
- **Option B:** Checkbox bật/tắt đưa ý vào bản tóm tắt, sửa văn bản inline, loại bỏ thẻ flashcard, nhập prompt cùng AI điều chỉnh.
- **Option C:** Nút 1-Click Rollback về bản ghi bài giảng gốc, sửa trực tiếp tóm tắt, gắn cờ lỗi AI, khôi phục nguyên trạng.

---

## 8. Human–AI Decision Table

| Human–AI Decision Dimension | Option A (User-Led) | Option B (Co-Creation) | Option C (AI-First) |
|---|---|---|---|
| **User does** | Chọn phân đoạn, tự gõ ghi chú, bấm gọi AI khi cần | Rà soát bản thảo, bật/tắt ý, sửa câu từ, prompt bổ sung | Đọc lướt Study Kit, xem Diff Log, sửa tóm tắt, gắn cờ lỗi |
| **AI does** | Đợi lệnh; chỉ tạo gợi ý cho đoạn được yêu cầu | Khởi tạo bản thảo có gắn nguồn và độ tin cậy; tinh chỉnh | Tự động tạo trọn bộ Executive Summary và Flashcards |
| **Agency Level** | `ASK / DON'T ACT` | `ACT to suggest / ASK before committing` | `ACT` |
| **Why this agency level** | Giúp người dùng tập trung sâu, tránh bị xao nhãng bởi AI | Giảm công sức khởi tạo mà vẫn đảm bảo độ tin cậy từng câu | Tối ưu hóa tốc độ cao nhất khi người dùng cần ôn thi gấp |
| **User expectation** | AI không can thiệp tự động | AI cung cấp bản phác thảo cần người dùng duyệt | AI hoàn thành sẵn tài liệu và người dùng kiểm tra lại |
| **Capability shown** | Tóm tắt đoạn đơn lẻ & tạo thẻ tương ứng | Phân tích toàn bài, gắn chip dẫn nguồn, gán điểm tin cậy | Tổng hợp toàn diện, so sánh diffs, theo dõi lịch sử chỉnh sửa |
| **Limitation shown** | Cần người dùng tự phân đoạn bài học | Một số ý có điểm tin cậy thấp cần người dùng đọc trích dẫn | Có rủi ro bỏ sót lỗi nếu người dùng không kiểm tra Diff |
| **Evidence shown** | Cửa sổ tra cứu toàn văn theo phân đoạn | Chip nguồn trực tiếp (`§1.1` đến `§3.2`) trên từng dòng | Nút đối chiếu nguồn bài giảng trên từng thẻ ôn tập |
| **Uncertainty shown** | Không hiện (vì người dùng tự duyệt từng đoạn) | Badge Certainty (Cao 95%, Trung bình 82%, Cảnh báo 58%) | Cảnh báo kiểm toán và đánh dấu lỗi suy diễn |
| **Preview** | Hộp thoại preview trước khi chấp nhận gợi ý | Xem trước câu trích dẫn gốc ngay dưới mỗi ý | Xem trước thay đổi trong bảng Diff Audit Log |
| **Edit** | Chỉnh sửa trực tiếp ô ghi chú | Nút "Sửa câu" inline | Nút "Sửa tóm tắt" mở form chỉnh sửa trực tiếp |
| **Reject** | Nút "Hủy bỏ đề xuất" | Nút "Loại bỏ" / Bỏ checkbox chọn | Nút "Gắn cờ báo lỗi AI" / Xóa thẻ |
| **Stop / Dismiss** | Đóng popup AI không áp dụng | Bỏ chọn các ý không mong muốn | Chuyển chế độ xem về nguyên bản |
| **Undo / Recovery** | Xóa ghi chú đã thêm, giữ nguyên transcript | Khôi phục ý đã sửa, đặt lại trạng thái checkbox | Nút "1-Click Rollback" khôi phục toàn bộ bài giảng gốc |
| **Final Decision Owner** | **User (Người học)** | **User (Người học)** | **User (Người học)** |
