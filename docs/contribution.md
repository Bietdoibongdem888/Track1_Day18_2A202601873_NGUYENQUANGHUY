# Team Contribution & Responsibility Matrix

**Track:** Track 1 — Day 18: Multiple Prototypes — Human–AI Design
**Team Size:** 2 Members

---

## 1. Team Members & Roles Overview

| Student Name | Student ID / MHV | Primary Ownership | Empirical Facilitation & Synthesis |
|---|---|---|---|
| **Nguyễn Quang Huy** | `2A202601873` | **Option A (User-Led Manual Assist)**<br>+ Shared Prototype Architecture<br>+ Technical Integration & QA | Facilitator Session 1 (Cao Các Tường)<br>Co-Facilitator Session 3 (Đặng Đức Hòa)<br>Joint Synthesis & Next Change |
| **Lăng Thị Phương Huế** | `2A202601915` | **Option B (Human + AI Co-Creation)**<br>+ Human–AI Decision Matrix<br>+ Evidence & Uncertainty Design | Facilitator Session 2 (Đinh Lê Quỳnh Phương)<br>Co-Facilitator Session 3 (Đặng Đức Hòa)<br>Joint Synthesis & Next Change |

---

## 2. Detailed Task Breakdown by Member

### Nguyễn Quang Huy (2A202601873)
1. **Kiến trúc Prototype chung (Shared Architecture):**
   - Thiết lập cấu trúc dự án Vite + React + TypeScript, cấu hình build, proxy scripts và linter.
   - Xây dựng hệ thống Design System CSS Dark Glassmorphism đạt chuẩn tiếp cận WCAG 2.1 AA.
   - Cài đặt cơ chế **Reset Scenario** toàn cục đảm bảo cách ly hoàn toàn trạng thái giữa các phiên kiểm thử.
2. **Chịu trách nhiệm chính Option A (User-Led Manual Assist):**
   - Lập trình luồng duyệt bài giảng theo phân đoạn và cơ chế gọi AI hỗ trợ chỉ khi người dùng yêu cầu (`ASK / DON'T ACT`).
   - Xây dựng bảng ghi chú cá nhân và bộ thẻ flashcards do người dùng tự tạo / tự duyệt.
3. **Đồng phát triển Option C (Autonomous Study Kit):**
   - Lập trình Bảng kiểm toán thay đổi (Diff Audit Console) và cơ chế 1-Click Rollback về bản ghi nguyên gốc bài giảng.
4. **Nghiên cứu Thực nghiệm & QA:**
   - Trực tiếp điều phối Session 1 với bạn Cao Các Tường (`2A202601236`) theo thứ tự `A → B → C`.
   - Cùng bạn Huế điều phối Session 3 với bạn Đặng Đức Hòa (`2A202601351`) theo thứ tự `C → A → B`.
   - Cùng bạn Huế xây dựng ma trận tổng hợp đa phiên và chốt quyết định *Per-Suggestion Compact Diff*.
   - Biên soạn AI Support Log cá nhân và thực hiện QA kỹ thuật đạt 100% pass.

---

### Lăng Thị Phương Huế (2A202601915)
1. **Thiết kế Tương tác Human–AI (Human–AI Interaction Design):**
   - Hoàn thiện Ma trận quyết định Human–AI 4 khía cạnh: Expectation, Agency, Evidence & Uncertainty, Control & Recovery.
   - Thiết kế cơ chế hiển thị điểm tin cậy (Certainty Scores) và gắn thẻ dẫn chứng trích xuất trực quan (§1.1, §2.3...).
2. **Chịu trách nhiệm chính Option B (Human + AI Co-Creation Workbench):**
   - Lập trình giao diện làm việc đồng sáng tạo cho phép người học lọc các ý nghi ngờ, chỉnh sửa câu từ inline và nhập prompt điều hướng cho AI.
   - Xây dựng Cửa sổ đối chiếu nguồn (Evidence Drawer) cho phép tra cứu toàn văn bài giảng song song.
3. **Đồng phát triển Option C (Autonomous Study Kit):**
   - Thiết kế logic cảnh báo lỗi suy diễn (Flag Error) và quy trình kiểm toán an toàn chống thiên kiến tự động hóa.
4. **Nghiên cứu Thực nghiệm & Giao thức:**
   - Soạn thảo Kịch bản kiểm thử 23 phần trung lập và bộ 17 câu hỏi phỏng vấn Post-test.
   - Trực tiếp điều phối Session 2 với bạn Đinh Lê Quỳnh Phương (`2A202601865`) theo thứ tự `B → C → A`.
   - Cùng bạn Huy điều phối Session 3 với bạn Đặng Đức Hòa (`2A202601351`) theo thứ tự `C → A → B`.
   - Cùng bạn Huy phân tích ranh giới Human–AI, cơ chế niềm tin và hoàn thiện báo cáo Gate 5.

---

## 3. Joint Ownership of Option C & Empirical Synthesis

- **Option C:** Được đồng phát triển bởi cả hai thành viên. Cả hai thống nhất tích hợp Diff Audit Console và nút 1-Click Rollback để bảo đảm người học luôn là người làm chủ cuối cùng.
- **Tổng hợp Thực nghiệm (Cross-Session Synthesis):** Cả hai thành viên đã họp bàn, phân tích sự phân kỳ giữa Session 1, 2, 3 và thống nhất không sử dụng quy tắc đa số (majority vote) mà chọn giải pháp **Tích hợp Compact Diff Preview vào Option B** để giải quyết triệt để bài toán rà soát nhanh mà không gây ngợp.

---

## 4. Cross-Review Agreement

Trước khi nộp bài, cả hai thành viên đã tiến hành chéo kiểm tra (Cross-Review):
- Nguyễn Quang Huy đã kiểm tra Option B về tính mượt mà của giao diện và tính nhất quán của dữ liệu mẫu.
- Lăng Thị Phương Huế đã kiểm tra Option A về tính độc lập của người dùng và sự rõ ràng của các thông báo trợ lý.
- Cả hai cùng xác nhận toàn bộ mã nguồn, tài liệu và bằng chứng thực nghiệm đều đạt chuẩn chất lượng cao nhất của VLearn.
