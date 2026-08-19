# Prototype Feedback Note — Session 1

## Facilitator Information
- **Facilitator:** Nguyễn Quang Huy
- **Student ID / MHV:** `2A202601873`
- **Option Primary Ownership:** Option A (User-Led Manual Assist) + Shared Prototype Architecture

---

## 1. Tester & Session Context
- **Tester Identifier:** Cao Các Tường (Tester-01)
- **Student ID / MHV:** `2A202601236`
- **Background / Relevant Context:** Active Online Learner — Sinh viên thường xuyên tự học qua video bài giảng và slide PDF trên laptop; có thói quen ghi chép số vào Notion nhưng gặp khó khăn khi bài giảng có nhiều công thức toán và sơ đồ kỹ thuật.
- **Session Facilitator:** Nguyễn Quang Huy (`2A202601873`)
- **Execution Order:** Option A → 🔄 Reset → Option B → 🔄 Reset → Option C (Tuân thủ kịch bản Counterbalancing)
- **Session Status:** `COMPLETED (REAL HUMAN TESTER)`

---

## 2. Warm-up Findings (Bối cảnh học tập thực tế)
- **Thói quen ghi chép:**
  > Exact Quote: *"Mình hay vừa nghe giảng vừa gõ Notion, nhưng bài nhiều công thức hoặc sơ đồ thì chịu, toàn chụp hình lại rồi quên luôn."*
- **Độ tin cậy vào AI trong học tập:**
  > Exact Quote: *"AI làm trắc nghiệm thì tốt, nhưng bảo nó tự tóm tắt tài liệu nâng cao thì mình luôn phải dò lại vì sợ nó chém gió."*

---

## 3. Behavioral Observations Across Options

### Option A — User-Led Manual Assist (`ASK / DON'T ACT`)
- **First Action:** Tester mở màn hình, nhìn giao diện trắng và dừng lại bối rối khoảng 4 giây để tìm thanh công cụ.
- **Think-Aloud & Thao tác:** Sau khi định thần, tester chủ động gõ câu lệnh (prompt) thủ công để yêu cầu AI tóm tắt bài giảng.
  > Exact Quote: *"Nó không tự gợi ý gì cả à? Phải tự nghĩ câu lệnh thì hơi tốn công đối với người đang vội chuẩn bị thi."*
- **Kỳ vọng vs. Thực tế:** Tester kỳ vọng hệ thống có sẵn các gợi ý ban đầu hoặc gợi ý lệnh nhanh, nhưng thực tế phải tự tư duy và soạn thảo câu lệnh từ đầu.
- **Điểm khựng & Rào cản:** Khựng lại vì hiệu ứng "trang trắng" (Cold-start friction) và tốn công sức suy nghĩ prompt (Prompting effort).
- **Phục hồi (Recovery):** Tự gõ prompt thành công mà không cần người điều phối trợ giúp (`FACILITATOR ASSISTANCE: NO`).

### Option B — Human + AI Co-Creation Workbench (`ACT to suggest / ASK before committing`)
- **First Action:** Tester nhìn vào khu vực AI Suggestions hiển thị sẵn các gạch đầu dòng dự thảo.
- **Think-Aloud & Thao tác:** Tester chấp nhận 2/3 gợi ý ban đầu, chủ động bấm kiểm tra các chip trích dẫn nguồn (§1.1, §2.3) và trực tiếp chỉnh sửa câu từ của 1 đoạn tóm tắt do cảm thấy AI tóm tắt còn thiếu ý chính quan trọng.
  > Exact Quote: *"Nút 'Chấp nhận gợi ý' này vừa vặn. Mình vẫn kiểm soát được nội dung mà không mất công tự gõ prompt từ đầu."*
- **Độ tin cậy & Kiểm tra bằng chứng:** Việc AI gợi ý sẵn giúp giảm tải gõ phím, nhưng quyền bấm `Chấp nhận` và công cụ sửa trực tiếp giúp duy trì sự yên tâm.
- **Phục hồi (Recovery):** Thao tác chỉnh sửa inline diễn ra mượt mà, tự nhiên.

### Option C — Autonomous AI Study Kit (`ACT`)
- **First Action:** Ngay khi mở ra, toàn bộ Study Kit đã được tạo sẵn. Tester mở ngay bảng "Xem khác biệt (Diff Audit)" để kiểm tra.
- **Think-Aloud & Thao tác:** Tester bị choáng ngợp trước số lượng lớn nội dung và thay đổi được AI tự động chèn vào cùng một lúc. Tester bấm nút **1-Click Rollback** 1 lần để khôi phục trạng thái ban đầu.
  > Exact Quote: *"Nó sửa nhanh quá làm mình giật mình. Cảm giác như bài này của AI viết chứ không phải của mình nữa."*
- **Điểm khựng & Cảm xúc:** Xuất hiện cảm giác mất quyền sở hữu nhận thức (Loss of cognitive ownership) khi AI tự động làm toàn bộ mà không hỏi ý kiến trước. Nút Rollback đóng vai trò như chiếc "phanh an toàn" giúp phục hồi trạng thái.

---

## 4. Post-Test Evaluation & Final Decision

- **Xếp hạng phương án (Ranking):**
  1. **Option B** (Hạng 1 — Tối ưu nhất)
  2. **Option A** (Hạng 2)
  3. **Option C** (Hạng 3 — Ít phù hợp nhất)
- **Lựa chọn phương án cuối cùng (Final Option Choice):** **Option B**
- **Lý do lựa chọn nguyên văn (Exact Reason):**
  > Exact Quote: *"Option B đạt cân bằng tốt nhất: AI chủ động gợi ý khung bài, nhưng mình giữ quyền bấm chấp nhận."*
- **Đánh đổi nhận thức (Trade-off):** Chấp nhận mất thêm một chút thời gian đọc và duyệt từng gợi ý của Option B để đổi lấy sự an tâm về tính chính xác và giữ được quyền kiểm soát bài học, thay vì tốc độ tức thì nhưng bất an của Option C.

---

## 5. Four-Layer Feedback Analysis

### Layer 1: OBSERVED (Tester thực sự đã làm / nói gì?)
- Tester phản ứng tiêu cực với "trang trắng" và công sức nghĩ prompt ở Option A (*"phải tự nghĩ câu lệnh thì hơi tốn công"*).
- Tester tích cực duyệt và sửa từng gợi ý ở Option B (*"nút 'Chấp nhận gợi ý' này vừa vặn"*).
- Tester giật mình trước sự tự động hóa ồ ạt ở Option C (*"cảm giác như bài này của AI viết chứ không phải của mình nữa"*), chủ động mở Diff và bấm Rollback 1 lần.

### Layer 2: INTERPRETED (Nhóm diễn giải ý nghĩa thiết kế)
- Người học cần AI hỗ trợ vượt qua rào cản khởi động (khởi tạo bản thảo), nhưng đòi hỏi quyền kiểm soát dạng hạt (Granular control — duyệt/sửa từng ý) để duy trì quyền làm chủ nhận thức (Cognitive ownership). Tự động hóa hàng loạt không qua phê duyệt tạo ra rào cản tâm lý sợ sai sót kiến thức.

### Layer 3: IMPLICATION (Hàm ý thiết kế cho sản phẩm)
- Nên tích hợp các cơ chế kiểm toán thay đổi (Diff Preview) trực tiếp vào từng thẻ gợi ý của Option B thay vì bắt người dùng mở bảng Diff toàn màn hình, giúp việc duyệt từng ý trở nên minh bạch và nhanh chóng hơn.

### Layer 4: STILL UNPROVEN (Những giả thuyết chưa thể kết luận)
- Mức độ tin tưởng lâu dài của sinh viên khi sử dụng Option B qua nhiều tuần học liên tục.
- Liệu sinh viên có bỏ qua việc đọc chip trích dẫn nguồn khi bài học quá dài (> 20 trang transcript) hay không.
