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
- **Execution Order:** Option A → 🔄 Reset → Option B → 🔄 Reset → Option C (Tuân thủ kịch bản Counterbalancing để giảm thiểu thiên kiến thứ tự)
- **Session Status:** `COMPLETED (REAL HUMAN TESTER)`

---

## 2. Warm-up Findings (Bối cảnh học tập thực tế)
- **Thói quen ghi chép:**
  > Exact Quote: *"Mình hay vừa nghe giảng vừa gõ Notion, nhưng bài nhiều công thức hoặc sơ đồ thì chịu, toàn chụp hình lại rồi quên luôn."*
- **Độ tin cậy vào AI trong học tập:**
  > Exact Quote: *"AI làm trắc nghiệm thì tốt, nhưng bảo nó tự tóm tắt tài liệu nâng cao thì mình luôn phải dò lại vì sợ nó chém gió."*

---

## 3. Primary Observation Dimensions (Tối đa 5 khía cạnh cốt lõi)

### 1. First Action (Hành động đầu tiên)
- **Option A:** Nhìn giao diện trắng, dừng lại bối rối khoảng 4 giây để tìm công cụ, sau đó tự gõ câu lệnh prompt yêu cầu AI tóm tắt bài giảng.
- **Option B:** Đọc ngay khu vực AI Suggestions hiển thị sẵn các gạch đầu dòng dự thảo.
- **Option C:** Toàn bộ Study Kit đã tạo sẵn; tester lập tức mở bảng "Xem khác biệt (Diff Audit)" để kiểm tra.

### 2. Hesitation / Misunderstanding (Điểm khựng & Hiểu lầm)
- **Option A:** Khựng lại vì hiệu ứng "trang trắng" (Cold-start friction) và tốn công sức suy nghĩ prompt.
  > Exact Quote: *"Nó không tự gợi ý gì cả à? Phải tự nghĩ câu lệnh thì hơi tốn công đối với người đang vội chuẩn bị thi."*
- **Option B:** Không có hiểu lầm đáng kể; tester hiểu rõ cơ chế duyệt từng mục.
- **Option C:** Choáng ngợp trước lượng lớn nội dung và thay đổi được AI tự động chèn vào cùng một lúc.
  > Exact Quote: *"Nó sửa nhanh quá làm mình giật mình. Cảm giác như bài này của AI viết chứ không phải của mình nữa."*

### 3. Evidence Read / Ignored (Đọc hay bỏ qua bằng chứng)
- **Option B:** Chủ động bấm kiểm tra các chip trích dẫn nguồn (§1.1, §2.3) để đối chiếu trước khi duyệt.
- **Option C:** Mở bảng Diff Audit để rà soát danh sách thay đổi.

### 4. Correction / Recovery / Facilitator Help (Sửa đổi & Phục hồi)
- **Option A:** Tự gõ prompt thành công (`FACILITATOR ASSISTANCE: NO`).
- **Option B:** Chấp nhận 2/3 gợi ý ban đầu, trực tiếp chỉnh sửa câu từ của 1 đoạn tóm tắt do cảm thấy AI tóm tắt còn thiếu ý chính quan trọng.
  > Exact Quote: *"Nút 'Chấp nhận gợi ý' này vừa vặn. Mình vẫn kiểm soát được nội dung mà không mất công tự gõ prompt từ đầu."*
- **Option C:** Bấm nút **1-Click Rollback** 1 lần để khôi phục trạng thái ban đầu sau khi bị ngợp bởi lượng thay đổi tự động.

### 5. Final Choice, Reason & Trade-off (Lựa chọn cuối cùng & Đánh đổi)
- **Xếp hạng phương án (Ranking):**
  1. **Option B** (Hạng 1 — Tối ưu nhất)
  2. **Option A** (Hạng 2)
  3. **Option C** (Hạng 3 — Ít phù hợp nhất)
- **Lựa chọn phương án cuối cùng (Final Option Choice):** **Option B**
- **Lý do lựa chọn nguyên văn (Exact Reason):**
  > Exact Quote: *"Option B đạt cân bằng tốt nhất: AI chủ động gợi ý khung bài, nhưng mình giữ quyền bấm chấp nhận."*
- **Đánh đổi nhận thức (Trade-off):** Chấp nhận mất thêm một chút thời gian đọc và duyệt từng gợi ý của Option B để đổi lấy sự an tâm về tính chính xác và giữ được quyền kiểm soát bài học, thay vì tốc độ tức thì nhưng bất an của Option C.

---

## 4. Four-Layer Feedback Analysis (Mô hình 4 Tầng Chuẩn)

### Layer 1: OBSERVED (Tester thực sự đã làm / nói gì?)
- Tester phản ứng tiêu cực với "trang trắng" và công sức nghĩ prompt ở Option A (*"phải tự nghĩ câu lệnh thì hơi tốn công"*).
- Tester tích cực duyệt và sửa từng gợi ý ở Option B (*"nút 'Chấp nhận gợi ý' này vừa vặn"*).
- Tester giật mình trước sự tự động hóa ồ ạt ở Option C (*"cảm giác như bài này của AI viết chứ không phải của mình nữa"*), chủ động mở Diff và bấm Rollback 1 lần.

### Layer 2: INTERPRETED (Nhóm diễn giải ý nghĩa thiết kế)
- Người học cần AI hỗ trợ vượt qua rào cản khởi động (khởi tạo bản thảo), nhưng đòi hỏi quyền kiểm soát dạng hạt (Granular control — duyệt/sửa từng ý) để duy trì quyền làm chủ nhận thức (Cognitive ownership). Tự động hóa hàng loạt không qua phê duyệt tạo ra rào cản tâm lý sợ sai sót kiến thức.

### Layer 3: DECIDED — NEXT CHANGE (Session Candidate)
- Đề xuất ứng viên thay đổi: Tích hợp cơ chế kiểm toán thay đổi thu nhỏ (Compact Diff Preview) trực tiếp vào từng thẻ gợi ý của Option B thay vì bắt người dùng mở bảng Diff toàn màn hình gây ngợp.

### Layer 4: STILL UNPROVEN (Những giả thuyết chưa thể kết luận)
- Mức độ tin tưởng lâu dài của sinh viên khi sử dụng Option B qua nhiều tuần học liên tục.
- Liệu sinh viên có bỏ qua việc đọc chip trích dẫn nguồn khi bài học quá dài (> 20 trang transcript) hay không.
- Sự sẵn sàng chi trả hoặc mức độ chấp nhận sử dụng giải pháp AI trong quy trình học tập thường nhật.
