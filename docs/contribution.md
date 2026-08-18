# Team Contribution & Responsibility Matrix

**Track:** Track 1 — Day 18: Multiple Prototypes — Human–AI Design  
**Team Size:** 2 Members  

---

## 1. Team Members & Roles Overview

| Student Name | Student ID / MHV | Primary Ownership | Secondary Contribution |
|---|---|---|---|
| **Nguyễn Quang Huy** | `2A202601873` | **Option A (User-Led Manual Assist)**<br>+ Shared Prototype Architecture<br>+ Technical Integration & QA | Joint Owner Option C<br>Review Option B<br>Facilitate Session 1<br>Group Synthesis Matrix |
| **Lăng Thị Phương Huế** | `2A202601915` | **Option B (Human + AI Co-Creation)**<br>+ Human–AI Decision Matrix<br>+ Evidence & Uncertainty Design | Joint Owner Option C<br>Review Option A<br>Facilitate Session 2<br>Test Plan Protocol |

---

## 2. Detailed Task Breakdown by Member

### Nguyễn Quang Huy (2A202601873)
1. **Kiến trúc Prototype chung (Shared Architecture):**
   - Thiết lập cấu trúc dự án Vite + React + TypeScript, cấu hình build và linter.
   - Xây dựng hệ thống Design System CSS hiện đại (Dark Glassmorphism) với các biến màu sắc, kiểu chữ và chuẩn tiếp cận WCAG 2.1 AA.
   - Cài đặt cơ chế **Reset Scenario** toàn cục đảm bảo cách ly trạng thái giữa các lần kiểm thử.
2. **Chịu trách nhiệm chính Option A (User-Led Manual Assist):**
   - Lập trình luồng duyệt bài giảng theo phân đoạn và cơ chế gọi AI hỗ trợ chỉ khi người dùng yêu cầu (`ASK / DON'T ACT`).
   - Xây dựng bảng ghi chú cá nhân và bộ thẻ flashcards do người dùng tự tạo / tự duyệt.
3. **Đóng góp chung vào Option C (Autonomous Study Kit):**
   - Lập trình Bảng kiểm toán thay đổi (Diff & Audit Console) và cơ chế 1-Click Rollback về bản ghi nguyên gốc bài giảng.
4. **Nghiên cứu & Đảm bảo chất lượng (QA & Research):**
   - Chuẩn bị biểu mẫu quan sát người dùng `prototype-feedback-note.md` cho Session 1.
   - Biên soạn AI Support Log cá nhân và thực hiện QA kiểm tra toàn bộ mã nguồn.

---

### Lăng Thị Phương Huế (2A202601915)
1. **Thiết kế Tương tác Human–AI (Human–AI Interaction Design):**
   - Hoàn thiện Ma trận quyết định Human–AI 4 khía cạnh: Expectation, Agency, Evidence & Uncertainty, Control & Recovery.
   - Thiết kế cơ chế hiển thị điểm tin cậy (Certainty Scores) và gắn thẻ dẫn chứng trích xuất trực quan (§1.1, §2.3...).
2. **Chịu trách nhiệm chính Option B (Human + AI Co-Creation Workbench):**
   - Lập trình giao diện làm việc đồng sáng tạo cho phép người học lọc các ý nghi ngờ, chỉnh sửa câu từ inline và nhập prompt điều hướng cho AI.
   - Xây dựng Cửa sổ đối chiếu nguồn (Evidence Drawer) cho phép tra cứu toàn văn bài giảng song song.
3. **Đóng góp chung vào Option C (Autonomous Study Kit):**
   - Thiết kế logic cảnh báo lỗi suy diễn (Flag Error) và quy trình kiểm toán an toàn chống thiên kiến tự động hóa.
4. **Chuẩn bị Kế hoạch kiểm thử (Test Plan Protocol):**
   - Soạn thảo câu hỏi bối cảnh trung lập, nhiệm vụ hướng kết quả (outcome-based task) và kịch bản dẫn dắt không định hướng (neutral facilitation script).
   - Chuẩn bị biểu mẫu quan sát người dùng `docs/feedback-hue.md` cho Session 2 và AI Support Log cá nhân.

---

## 3. Joint Ownership of Option C

Option C được phát triển và đồng sở hữu bởi cả hai thành viên:
- **Định vị:** Mô hình khởi tạo tự động ở mức độ cao nhất (`ACT`), giúp tối ưu hóa tốc độ khi cần ôn thi cấp tốc.
- **Biện pháp an toàn chung:** Cả hai thành viên đã cùng thống nhất không để AI tự động chốt dữ liệu mà bắt buộc phải có Diff Audit Console và nút 1-Click Rollback để bảo đảm người học luôn là người đưa ra quyết định cuối cùng.

---

## 4. Cross-Review Agreement

Trước khi đóng gói dự án, cả hai thành viên đã tiến hành chéo kiểm tra (Cross-Review):
- Nguyễn Quang Huy đã kiểm tra Option B về tính mượt mà của giao diện và tính nhất quán của dữ liệu mẫu.
- Lăng Thị Phương Huế đã kiểm tra Option A về tính độc lập của người dùng và sự rõ ràng của các thông báo trợ lý.
- Cả hai cùng xác nhận không có phương án nào bị làm sơ sài hay thiên vị về mặt thiết kế.
