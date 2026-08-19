# Day 18 Gate Audit Report

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design
**Team:** Nguyễn Quang Huy (`2A202601873`) & Lăng Thị Phương Huế (`2A202601915`)
**Case Continuity:** `Case B — AI Notes: Personal Learning Notes` (Tiếp nối trực tiếp từ Day 17)
**Date of Audit:** 2026-08-19

---

## 1. Five-Gate Quality Audit Matrix

| Gate | Status | Evidence & Implementation Summary | Remaining Blocker |
|---|---|---|---|
| **Gate 1 — Evidence Continuity** | **PASS** | Tiếp nối chính xác `Case B — AI Notes: Personal Learning Notes` từ Day 17 ([`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy)). Trích xuất đầy đủ 5 thành phần Problem Hypothesis, giữ nguyên các phát biểu gốc của Learner A & Learner B và danh mục Still Unproven. | Không có blocker. |
| **Gate 2 — Meaningful Options** | **PASS** | Ba phương án A, B, C dùng chung 70% Shared Shell, cùng bối cảnh bài giảng (*Distributed Systems: Raft vs. Paxos*), phân định rõ ranh giới tự chủ: Option A (`ASK / DON'T ACT`), Option B (`ACT to suggest / ASK before committing`), Option C (`ACT`). Vượt qua bài kiểm tra Distance Check. | Không có blocker. |
| **Gate 3 — Human Control** | **PASS** | Phân định rõ 4 khía cạnh tương tác (Expectation, Agency, Evidence, Control/Recovery). Người dùng luôn là người ra quyết định cuối cùng (Final Decision Owner) với đầy đủ công cụ: Inline Edit, Reject, Delete, Diff Audit và 1-Click Rollback. | Không có blocker. |
| **Gate 4 — Test-Ready Prototype** | **PASS** | Ứng dụng Micro-prototype React + TS + Vanilla CSS hoạt động hoàn chỉnh, nút **🔄 Reset Scenario** cô lập hoàn toàn trạng thái giữa các phiên, không chứa từ ngữ dẫn dắt ("Best", "Smartest"). Được thiết kế với độ tương phản và cấu trúc ngữ nghĩa định hướng theo tiêu chuẩn tiếp cận WCAG 2.1 AA. | Không có blocker. |
| **Gate 5 — Learning & Empirical Synthesis** | **PASS** | Hoàn thành 3 phiên kiểm thử thực tế độc lập với 3 người học thật (Cao Các Tường, Đinh Lê Quỳnh Phương, Đặng Đức Hòa) theo thứ tự Counterbalanced xoay vòng để giảm thiểu sai số thứ tự. Trích xuất đầy đủ Think-Aloud, hành vi kiểm tra nguồn, điểm khựng, cơ chế niềm tin và ranh giới tương tác Human–AI. Chốt và triển khai duy nhất **01 Next Change** (Per-Suggestion Compact Diff) có nguồn gốc 100% từ bằng chứng thực nghiệm. | Không có blocker. Gate 5 chính thức đạt chuẩn PASS. |

---

## 2. Gate-by-Gate Verification Detail

### Gate 1: Evidence Continuity (PASS)
- **Authoritative Source:** Day 17 Repository [`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy).
- **User:** Active Online Learner (Học viên trực tuyến chủ động ghi chép, chụp màn hình, lưu tài liệu bài giảng).
- **Five Problem Components:**
  - *User:* Active Online Learner.
  - *Situation:* Đang tự học bài giảng trực tuyến hoặc ôn tập chuẩn bị thi.
  - *Job:* Lưu giữ và dễ dàng truy xuất các ý chính, công thức kèm ngữ cảnh bài học gốc.
  - *Barrier:* Ghi chú/ảnh chụp bị phân tán, lộn xộn, mất liên kết ngữ cảnh bài giảng.
  - *Consequence:* Mất 5+ phút tìm kiếm trong album ảnh, nản lòng bỏ cuộc hoặc bỏ xó tài liệu.

### Gate 2: Meaningful Options (PASS)
- **Option A (User-Led Manual Assist — Chủ quản: Nguyễn Quang Huy):** Cơ chế `ASK / DON'T ACT`. AI chỉ chạy khi người học chủ động chọn phân đoạn và bấm nút gọi AI.
- **Option B (Human + AI Co-Creation — Chủ quản: Lăng Thị Phương Huế):** Cơ chế `ACT to suggest / ASK before committing`. AI tự động đề xuất khung bản thảo có gắn chip trích dẫn nguồn (§1.1, §2.3) và điểm tin cậy; người học duyệt, lọc ý và chỉnh sửa trước khi chấp nhận.
- **Option C (Autonomous AI Study Kit — Đồng chủ quản: Huy & Huế):** Cơ chế `ACT`. AI tự động phân tích và tạo trọn gói bộ tóm tắt + flashcard ngay khi mở bài học, đi kèm Bảng kiểm toán Diff Audit và nút 1-Click Rollback về bản gốc.

### Gate 3: Human Control (PASS)
- Tuyệt đối không có hành động đơn phương mang tính vĩnh viễn từ phía AI. Mọi nội dung AI tạo ra đều có thể chỉnh sửa trực tiếp, từ chối hoặc khôi phục hoàn toàn về trạng thái nguyên bản qua 1-Click Rollback.

### Gate 4: Test-Ready (PASS)
- Ứng dụng độc lập, không phụ thuộc vào người điều phối giải thích giao diện.
- Người dùng có thể tự thực hiện: Mở trang → Đọc bối cảnh → Thao tác Option A → Reset → Thao tác Option B → Reset → Thao tác Option C.

### Gate 5: Empirical Synthesis (PASS)
- **3 Người học thực tế đã hoàn thành kiểm thử:**
  1. *Cao Các Tường (2A202601236 — Session 1, Facilitator: Nguyễn Quang Huy):* Trải nghiệm `A → B → C`. Chọn **Option B** (Rank: B > A > C) vì đạt sự cân bằng tối ưu giữa tốc độ và quyền duyệt từng ý.
  2. *Đinh Lê Quỳnh Phương (2A202601865 — Session 2, Facilitator: Lăng Thị Phương Huế):* Trải nghiệm `B → C → A`. Chọn **Option C** (Rank: C > B > A) vì ưu tiên tốc độ sát ngày thi và rất an tâm nhờ có Bảng Diff Audit trực quan.
  3. *Đặng Đức Hòa (2A202601351 — Session 3, Facilitator: Huy & Huế):* Trải nghiệm `C → A → B`. Chọn **Option B** (Rank: B > A > C) vì coi trọng việc "vừa duyệt vừa học", kiên quyết loại bỏ tự động hóa ồ ạt của Option C qua nút Rollback.
- **Tổng hợp & Phân tích Đa phiên (Cross-Session Synthesis):**
  - *Điểm hội tụ:* Không người học nào chọn Option A làm phương án số 1 do rào cản phải tự nghĩ câu lệnh (Prompting friction); Cả 3 người học đều yêu cầu phải có công cụ kiểm toán và phục hồi (Diff / Rollback / Citation).
  - *Ranh giới Human–AI:* AI hỗ trợ soạn thảo thô và trích xuất ý chính; Con người giữ quyền duyệt từng hạt (Granular approval), chỉnh sửa văn phong và đưa ra quyết định cuối cùng.
  - *Cơ chế niềm tin:* Niềm tin không đến từ sự tự chủ của AI mà đến từ tính minh bạch (Trích dẫn nguồn), khả năng rà soát (Diff) và tính khả đảo (Rollback).
- **Duy nhất 01 Thay đổi Tiếp theo (ONE NEXT CHANGE):**
  - **Quyết định & Thực thi:** Tích hợp "Bản xem trước Khác biệt Thu nhỏ theo từng Gợi ý" (Per-Suggestion Compact Diff Preview) vào trực tiếp từng thẻ gợi ý của Option B kèm nhãn phân biệt rõ ràng.

---

## 3. Kết luận Kiểm toán Tổng thể

```text
GATE 1: PASS
GATE 2: PASS
GATE 3: PASS
GATE 4: PASS
GATE 5: PASS

FINAL VERDICT: COMPLETE (Đạt chuẩn 100% Tiêu chí Thẩm định Track 1 Day 18)
```
