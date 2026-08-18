# Day 18 Gate Audit Report

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design
**Team:** Nguyễn Quang Huy (`2A202601873`) & Lăng Thị Phương Huế (`2A202601915`)
**Case Continuity:** `Case B — AI Notes: Personal Learning Notes` (Tiếp nối trực tiếp từ Day 17)
**Date of Audit:** 2026-08-18

---

## 1. Five-Gate Quality Audit Matrix

| Gate | Status | Evidence & Implementation Summary | Remaining Blocker |
|---|---|---|---|
| **Gate 1 — Evidence Continuity** | **PASS** | Tiếp nối chính xác `Case B — AI Notes: Personal Learning Notes` từ repository gốc Day 17 ([`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy)). Trích xuất đầy đủ dữ liệu hành vi, workarounds, hậu quả và exact quotes của Learner A & Learner B. Đầy đủ 5 thành phần Problem Hypothesis và danh mục Still Unproven. | Không có blocker. |
| **Gate 2 — Meaningful Options** | **PASS** | Ba phương án A, B, C dùng chung 100% bối cảnh, nhiệm vụ, bộ dữ liệu transcript mẫu nhưng khác biệt thực chất về cơ chế: Option A (User-Led On-demand `ASK`), Option B (Co-Creation Workbench `ACT to suggest`), Option C (Autonomous Kit with Diff & Rollback `ACT`). Vượt qua Distance Check. | Không có blocker. |
| **Gate 3 — Human Control** | **PASS** | Cả 3 phương án đều phân định rõ 4 khía cạnh tương tác (Expectation, Agency, Evidence/Uncertainty, Control/Recovery). Người dùng luôn là người đưa ra quyết định cuối cùng (Final Decision Maker) và có đầy đủ đường phục hồi (Edit, Reject, Undo, Rollback, Reset). | Không có blocker. |
| **Gate 4 — Test-Ready** | **PASS** | Ứng dụng Micro-prototype xây dựng bằng Vite + React + TS hoàn toàn chạy được, thiết kế 70% Shared Shell trung tính, không chứa từ ngữ dẫn dắt ("Best", "Smartest"). Nút **🔄 Reset Scenario** hoạt động hoàn hảo để xóa dữ liệu giữa các phiên. Đạt chuẩn tiếp cận WCAG 2.1 AA. | Không có blocker. Ứng dụng sẵn sàng để người ngoài nhóm tự thao tác độc lập. |
| **Gate 5 — Learning & Empirical Synthesis** | **BLOCKED (Real Testers Required)** | Kế hoạch kiểm thử (Test Plan), kịch bản dẫn dắt trung lập và biểu mẫu ghi chép cho 3 phiên độc lập đã được chuẩn bị đầy đủ 100%. | **BLOCKED — THREE INDEPENDENT TESTER SESSIONS REQUIRED**. Theo quy định nghiêm ngặt của VLearn, nhóm tuyệt đối không làm giả dữ liệu tester, quote phỏng vấn hay tự chọn phương án thắng cuộc. |

---

## 2. Gate-by-Gate Verification Detail

### Gate 1: Evidence Continuity (PASS)
- **Authoritative Source:** Day 17 Repository [`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy) (`README.md`, `interview/note.md`).
- **User:** Active Online Learner (Học viên trực tuyến chủ động).
- **Situation:** Tự học bài giảng trực tuyến hoặc dùng lại tài liệu cũ để ôn tập/làm bài tập.
- **Job:** Lưu giữ và dễ dàng tìm kiếm, xâu chuỗi các dấu vết học tập (learning traces) kèm ngữ cảnh bài học gốc.
- **Barrier:** Ghi chú/ảnh chụp bị phân tán, lộn xộn trong thiết bị, mất liên kết với bài học gốc.
- **Consequence:** Mất 5+ phút tìm kiếm trong album ảnh, bực bội nản lòng hoặc bỏ xó tài liệu.
- **Source Observations & Exact Quotes:**
  - Learner A: Dùng điện thoại chụp 8 ảnh slide, lưu lẫn trong album ảnh chung, mất 5 phút tìm kiếm (*"Chụp xong để trong album ảnh chung với ảnh đi chơi, giờ muốn tìm lại để làm bài tập thì phải lướt tìm mỏi mắt"*).
  - Learner B: Dùng split-screen iPad + GoodNotes, gặp ma sát khi xem biểu đồ lớn (*"Màn hình iPad chia đôi bị nhỏ quá, mỗi lần muốn xem bản đồ hay bảng số liệu lớn là mình lại phải tắt split-screen đi..."*).

### Gate 2: Meaningful Options (PASS)
- Option A: Khởi tạo hoàn toàn bởi người dùng (`User-Led`), AI chỉ phản hồi khi được bấm nút gọi theo phân đoạn.
- Option B: Đồng sáng tạo (`Co-Creation`), AI chuẩn bị bản thảo gắn chip trích dẫn nguồn và nhãn độ tin cậy; người học lọc và tinh chỉnh cùng AI.
- Option C: Tự động hóa trọn gói (`AI-First`), AI tạo ngay toàn bộ tài liệu nhưng được bảo vệ bằng Diff & Audit Console và nút 1-Click Rollback về bản gốc.

### Gate 3: Human Control (PASS)
- Không có hành động đơn phương mang tính vĩnh viễn từ phía AI.
- Mọi nội dung do AI tạo ra đều có thể chỉnh sửa trực tiếp, loại bỏ hoặc khôi phục về trạng thái nguyên bản bài giảng.

### Gate 4: Test-Ready (PASS)
- Ứng dụng độc lập, không phụ thuộc vào người điều phối giải thích giao diện.
- Người dùng có thể tự thực hiện: Mở trang → Đọc bối cảnh → Thao tác A → Reset → Thao tác B → Reset → Thao tác C.

### Gate 5: Learning (BLOCKED)
- Khung tổng hợp nhóm `group-feedback-synthesis.md` đã sẵn sàng ma trận so sánh. Quyết định `Next Change` sẽ được cập nhật ngay khi hoàn thành 3 phiên kiểm thử thực tế.
