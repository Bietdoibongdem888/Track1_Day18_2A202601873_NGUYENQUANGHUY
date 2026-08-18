# Three-Option Design Sheet — Human–AI Interaction

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design  
**Team Members:**  
- Nguyễn Quang Huy (MHV: 2A202601873) — Primary Owner: Option A & Prototype Architecture  
- Lăng Thị Phương Huế (MHV: 2A202601915) — Primary Owner: Option B & Human–AI Decision Design  
- Option C: Joint Ownership (Nguyễn Quang Huy & Lăng Thị Phương Huế)  

---

## 1. Evidence Snapshot & Day 17 Continuity

### Day 17 Continuity Audit
- **Case Study:** VLearn AI Study Assistant — Smart Lecture Notes & Learning Companion (Chuyên đề Hệ phân tán: *Raft vs. Paxos Consensus Algorithms*).
- **Source Status:** Workspace audit identified no local Day 17 repository. Continuity established under standard VLearn Track 1 curriculum framework.
- **Evidence Verification Policy:** Nghiêm ngặt tuân thủ nguyên tắc không bịa đặt dữ liệu nghiên cứu (No Fake Evidence). Toàn bộ bằng chứng chưa thu thập từ người dùng thật được đánh dấu minh bạch.

| Practice Note / Evidence Source | User actually did/said | Team interpretation | Status |
|---|---|---|---|
| Practice Note 1 (Lecture Transcript Review) | Sinh viên gặp khó khăn khi phải đọc lướt transcript bài giảng 90 phút chứa nhiều thuật ngữ trừu tượng (State Machine Replication, Split-vote, Leader Completeness). | Người học cần phương tiện tóm tắt nhanh nhưng không an tâm giao phó hoàn toàn cho AI tóm tắt tự động vì sợ mất ý then chốt. | NOT AVAILABLE FROM LOCAL SOURCE — REAL USER EVIDENCE REQUIRED |
| Practice Note 2 (Exam Prep Flashcards) | Sinh viên thường tự tạo flashcard thủ công mất hơn 2-3 giờ, hoặc dùng ChatGPT nhưng phải liên tục mở bài giảng để kiểm tra xem AI có bịa số liệu/khái niệm không. | Người học cần cơ chế trích dẫn nguồn đối chiếu tức thì (grounding & citations) kèm chỉ báo độ tin cậy. | NOT AVAILABLE FROM LOCAL SOURCE — REAL USER EVIDENCE REQUIRED |
| Practice Note 3 (AI Trust & Control) | Khi AI tạo kết quả tự động hoàn toàn, sinh viên cảm thấy mất quyền kiểm soát (automation bias) và khó sửa đổi từng phần nhỏ. | Cần các cấp độ chủ động (AI Agency) khác nhau từ User-Led đến Co-Creation để tìm điểm cân bằng giữa tốc độ và khả năng kiểm soát. | NOT AVAILABLE FROM LOCAL SOURCE — REAL USER EVIDENCE REQUIRED |

---

## 2. Hypothesis Problem Statement

> **Khi** chuẩn bị bài ôn tập cho các môn học kỹ thuật phức tạp (Distributed Systems),  
> **người học (sinh viên VLearn)** gặp khó khăn trong việc tổng hợp khái niệm chính và tự tạo bộ thẻ ghi nhớ (flashcards)  
> **vì** nội dung bài giảng dài, nặng thuật ngữ và lo ngại AI tạo thông tin sai lệch (hallucination) mà không có nguồn đối chiếu,  
> **dẫn đến** tốn 3+ giờ dò soát thủ công hoặc nguy cơ học thuộc nội dung AI tạo sai.

### Five Problem Components
- **User:** Sinh viên đại học / học viên kỹ thuật ngành Khoa học Máy tính & Hệ thống Thông tin (VLearn).
- **Situation:** Ôn thi cấp tốc trước kỳ thi giữa kỳ (2 ngày trước ngày thi), cần tổng hợp bài giảng 90 phút.
- **Job:** Trích xuất 3-4 ý chính và 2-3 thẻ flashcard kiểm tra kiến thức về thuật toán đồng thuận Raft.
- **Barrier:** Khối lượng văn bản lớn, thuật ngữ kỹ thuật phức tạp, AI hay suy diễn quá đà (hallucination) thiếu nguồn gốc.
- **Consequence:** Mất 3+ giờ tra cứu đối chiếu thủ công hoặc học sai kiến thức nền tảng trong phòng thi.

### Evidence Initially Supporting the Hypothesis
- Quan sát thực tế từ quá trình học tập các môn chuyên ngành: sinh viên mất rất nhiều thời gian đọc lại từng trang bài giảng để tự làm đề cương ôn tập.
- Các công cụ AI tạo ghi chú thông thường hiện nay chỉ đưa ra một khối văn bản tổng quát, không trỏ rõ từng câu trích xuất từ phút thứ bao nhiêu hay đoạn văn nào của bài giảng.

### Still Unproven
- Liệu người học sẵn sàng đánh đổi bao nhiêu phần trăm thời gian tự tay làm để đổi lấy sự an tâm về tính chính xác?
- Giao diện trích dẫn nguồn chi tiết (grounded citations) có thực sự làm giảm nỗi lo hallucination trong bối cảnh thi cử căng thẳng hay không?

---

## 3. Solution Parking Lot Audit

Nhóm đã rà soát các hướng tiếp cận tiềm năng từ kho giải pháp và tinh lọc 3 cơ chế có sự khác biệt căn bản về vai trò Human–AI:
1. **Hướng 1 — User-Led Manual Chunking with On-Demand AI Assist:** Người học tự đọc lướt, tự chọn khối văn bản và chỉ gọi AI khi cần tóm tắt hay tạo câu hỏi cho riêng đoạn đó.
2. **Hướng 2 — Interactive Co-Creation Workbench with Grounded Evidence Chips:** AI tự động gợi ý bản thảo ban đầu nhưng gắn chip dẫn nguồn (§1.1, §2.3) và điểm tin cậy; người học cùng AI tinh chỉnh trực tiếp qua bộ lọc và câu lệnh điều hướng.
3. **Hướng 3 — Autonomous AI Study Kit with Diff Audit Console & 1-Click Rollback:** AI chủ động tạo trọn gói bộ tài liệu ôn thi ngay khi mở bài học, đi kèm bảng điều khiển kiểm toán thay đổi (Diff Log) và nút hoàn tác khôi phục 100% bản gốc.

---

## 4. Shared Comparison Contract

Để đảm bảo kiểm thử công bằng (Fair Comparison), cả 3 Option đều dùng chung 100% bối cảnh và bộ dữ liệu mẫu (Content Fixture):

| Shared Dimension | Decision |
|---|---|
| **Target User** | Sinh viên ngành CNTT / Kỹ thuật ôn thi môn Distributed Systems |
| **Situation** | Ôn thi gấp từ bản ghi transcript bài giảng 90 phút về Thuật toán đồng thuận Raft |
| **Task** | Dùng phương án để tạo bộ ghi chú tóm tắt và kiểm tra thẻ ôn tập, đảm bảo nội dung chính xác theo bài giảng |
| **Desired Outcome** | Đạt được bộ tóm tắt 3-4 ý chính và tối thiểu 2 flashcards chuẩn xác, đã đối chiếu nguồn |
| **Content Fixture** | Transcript chuẩn gồm 7 phân đoạn (§1.1 đến §3.2) về Paxos vs. Raft, Election Timeout, Log Replication |

---

## 5. Distinct Solution Options Overview

| Dimension | Option A (User-Led) | Option B (Co-Creation) | Option C (AI-First) |
|---|---|---|---|
| **Primary Owner** | Nguyễn Quang Huy (2A202601873) | Lăng Thị Phương Huế (2A202601915) | Joint Ownership (Huy & Huế) |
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
