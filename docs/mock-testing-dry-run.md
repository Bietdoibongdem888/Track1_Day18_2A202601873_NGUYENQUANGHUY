# Mock Testing & Pipeline Dry-Run Simulation

> [!CAUTION]
> **ACADEMIC INTEGRITY WARNING — SIMULATION ONLY**  
> Tài liệu này được tạo ra **duy nhất cho mục đích diễn tập quy trình (Dry-run)**, xác thực tính đầy đủ của bộ câu hỏi và kiểm tra độ chặt chẽ của ma trận tổng hợp đa phiên.  
> Toàn bộ các phát biểu, hành vi quan sát, và lựa chọn phương án trong tệp này là **DỮ LIỆU GIẢ LẬP (MOCK DATA)**.  
> Tệp này **KHÔNG CÓ GIÁ TRỊ THỰC NGHIỆM** và **KHÔNG THAY THẾ DỮ LIỆU KIỂM THỬ THỰC TẾ**.  
> **Gate 5 chính thức vẫn tiếp tục giữ trạng thái BLOCKED** cho đến khi dữ liệu thực địa từ 3 người học thật được thu thập và cập nhật vào các tệp feedback chính thức.

---

## 1. Mục tiêu Diễn tập (Dry-Run Objectives)

1. Kiểm tra tính bao quát và khả năng ghi nhận của biểu mẫu 7 chiều quan sát hành vi.
2. Thử nghiệm tính chặt chẽ của quy trình bóc tách 4 tầng dữ liệu (`OBSERVED` → `INTERPRETED` → `IMPLICATION` → `STILL UNPROVEN`).
3. Kiểm tra tính trung thực của phương pháp tổng hợp nhóm (Cross-Session Synthesis) khi đối mặt với sự phân kỳ ý kiến (Divergence 1-1-1).
4. Thử nghiệm chuỗi lập luận truy xuất nguồn gốc (Traceability Chain) cho duy nhất **01 Next Change**.

---

## 2. Diễn tập 4 Tầng Bóc tách cho 3 Phiên Giả lập (Mock Sessions)

### Session 1 (Mock) — Cao Các Tường (`2A202601236`) — Thứ tự `A → B → C`
- **Tầng 1: MOCK OBSERVED (Hành vi & Phát biểu quan sát)**
  - *Option A:* Tester đọc transcript 15s, mất 8s tìm nút gọi AI bên ngoài vùng text. Nói: *"Chắc mình phải tự chọn đoạn quan trọng trước... Kiểu này kiểm soát được nhưng nếu bài dài chắc hơi mất công."*
  - *Option B:* Nhìn AI suggestion trước. Thấy Certainty Score 92%, diễn giải là khả năng đúng 92%. Chỉ mở Citation cho 1 ý khó hiểu, bỏ qua các ý còn lại. Chỉnh sửa câu summary trước khi accept.
  - *Option C:* Thấy Study Kit tự động, cuộn nhanh. Nói: *"Nhanh thật nhưng mình chưa biết nó lấy mấy ý này từ đâu... Nếu ôn gấp thì tiện nhưng không đọc lại thì dễ tin luôn AI."* Mở Diff để xem thay đổi, không bấm Rollback vì thấy output chưa sai lệch nghiêm trọng.
  - *Lựa chọn cuối:* Chọn **Option B** (Ranking: B > C > A). Lý do: Cân bằng giữa tốc độ tạo bản thảo và khả năng kiểm soát/sửa trước khi chốt.
- **Tầng 2: MOCK INTERPRETED (Diễn giải ý nghĩa thiết kế)**
  - Tester đánh giá cao tốc độ AI nhưng có nhu cầu "bảo hiểm" bằng việc giữ quyền can thiệp vào bản thảo. Certainty Score có nguy cơ bị hiểu sai thành xác suất chính xác toán học nếu không có nhãn ngữ cảnh.
- **Tầng 3: MOCK IMPLICATION (Hàm ý thiết kế)**
  - Cần tinh chỉnh nhãn giải thích cho Certainty Score và hỗ trợ hiển thị trích dẫn nguồn nhẹ nhàng, trực quan hơn.
- **Tầng 4: MOCK STILL UNPROVEN (Giả thuyết chưa chứng minh)**
  - Liệu trong áp lực thi cử thực tế vài giờ trước khi thi, người học có duy trì thói quen kiểm tra nguồn có chọn lọc như kịch bản mô phỏng không?

---

### Session 2 (Mock) — Đinh Lê Quỳnh Phương (`2A202601865`) — Thứ tự `B → C → A`
- **Tầng 1: MOCK OBSERVED (Hành vi & Phát biểu quan sát)**
  - *Option B:* Mở Citation ngay ở ý đầu tiên trước khi đọc hết summary. Nói: *"Mình thích tự sửa lại theo cách mình hiểu hơn là lấy nguyên câu AI."* Khựng lại ở nút `Accept` vì lo sợ sẽ bị khóa không cho sửa tiếp.
  - *Option C:* Thấy toàn bộ nội dung được tạo tự động. Nói: *"Nó tự tạo nhiều quá... Mình cảm giác đang kiểm tra bài của AI chứ không phải tự học."* Bấm thử nút Rollback và an tâm hơn khi biết có thể quay lại.
  - *Option A:* Tự chọn text và gõ note, cảm thấy quen thuộc với thói quen học bình thường. Chỉ gọi AI sau khi đã có khung ý tưởng.
  - *Lựa chọn cuối:* Chọn **Option A** (Ranking: A > B > C). Lý do: Muốn trực tiếp xử lý kiến thức để ghi nhớ sâu, coi việc gõ note thủ công là một phần của quá trình tư duy chứ không chỉ là thao tác tốn sức.
- **Tầng 2: MOCK INTERPRETED (Diễn giải ý nghĩa thiết kế)**
  - Đối với nhóm người học ưu tiên "quyền làm chủ kiến thức" (Learning Ownership), tự động hóa quá mức tạo cảm giác bị tước quyền học tập và gây nghi ngờ về hiệu quả ghi nhớ. Nút `Accept` gây rào cản tâm lý vì tạo cảm giác "chốt vĩnh viễn".
- **Tầng 3: MOCK IMPLICATION (Hàm ý thiết kế)**
  - Option A cần bổ sung phím tắt/menu ngữ cảnh gọi AI nhanh tại chỗ. Cần làm rõ trạng thái của nút Accept là "Đưa vào bản nháp" chứ không khóa chỉnh sửa.
- **Tầng 4: MOCK STILL UNPROVEN (Giả thuyết chưa chứng minh)**
  - Khi đối mặt với bài giảng cực dài (> 2 tiếng), người học theo trường phái Manual-first có kiên trì tự gõ toàn bộ không?

---

### Session 3 (Mock) — Đặng Đức Hòa (`2A202601351`) — Thứ tự `C → A → B`
- **Tầng 1: MOCK OBSERVED (Hành vi & Phát biểu quan sát)**
  - *Option C:* Thấy tài liệu tự động xuất hiện, chuyển ngay sang flashcards mà không mở Diff hay Citation. Nói: *"Đây đúng kiểu mình hay dùng... Nếu nội dung nhìn hợp lý thì mình chưa cần check ngay."*
  - *Option A:* Thấy phải tự chọn từng đoạn và gọi AI. Dừng lại nhiều lần, nói: *"Nếu mình phải đọc hết để chọn thì mất lợi thế của AI... Mình không dùng nếu đang ôn gấp."*
  - *Option B:* Dùng bản thảo gợi ý, chỉ mở Citation khi thấy một thuật ngữ chưa từng gặp. Chỉnh sửa 1 thẻ flashcard.
  - *Lựa chọn cuối:* Chọn **Option C** (Ranking: C > B > A). Lý do: Ưu tiên tối đa tốc độ tạo tài liệu ôn tập trước, sau đó chỉ tra cứu lại khi gặp điểm nghi ngờ.
- **Tầng 2: MOCK INTERPRETED (Diễn giải ý nghĩa thiết kế)**
  - Người học thiên về tốc độ dễ rơi vào thiên kiến tự động hóa (Automation Bias), sẵn sàng bỏ qua khâu kiểm tra ban đầu nếu tài liệu nhìn có vẻ mạch lạc, hợp lý (plausible).
- **Tầng 3: MOCK IMPLICATION (Hàm ý thiết kế)**
  - Các giải pháp tự động hóa cao như Option C bắt buộc phải có cơ chế cảnh báo chủ động (Visual Proactive Cues) tại các đoạn suy diễn không chắc chắn để kích hoạt hành vi kiểm tra.
- **Tầng 4: MOCK STILL UNPROVEN (Giả thuyết chưa chứng minh)**
  - Tỷ lệ phát hiện lỗi sai tinh vi (subtle hallucinations) của nhóm người dùng AI-First trong các kỳ thi kỹ thuật thực tế là bao nhiêu?

---

## 3. Ma trận Đối chiếu Đa phiên Giả lập (Mock Cross-Session Matrix)

| Khía cạnh quan sát | Session 1 (Cao Các Tường — Mock) | Session 2 (Đinh Lê Quỳnh Phương — Mock) | Session 3 (Đặng Đức Hòa — Mock) | Xu hướng Phân kỳ & Hội tụ (Mock Synthesis) |
|---|---|---|---|---|
| **Lựa chọn phương án** | **Option B** (Co-creation) | **Option A** (Manual-first) | **Option C** (AI-first) | **Phân kỳ hoàn toàn (1 - 1 - 1)**: Thể hiện 3 phân khúc nhu cầu học tập rõ rệt. Tuyệt đối không thể dùng quy tắc biểu quyết đa số. |
| **Hành vi kiểm tra nguồn (Evidence)** | Kiểm tra có chọn lọc (chỉ mở với ý khó hiểu/nghi ngờ). | Kiểm tra ngay từ đầu trước khi đọc bản thảo. | Bỏ qua kiểm tra ban đầu, chỉ tra cứu khi gặp điểm bất thường. | **Hội tụ:** Không ai mở 100% tất cả citation; hành vi kiểm tra luôn bị kích hoạt bởi "độ lạ" của kiến thức hoặc mức độ nghi ngờ cá nhân. |
| **Phản ứng với Certainty Score** | Diễn giải là xác suất đúng 92%. | Bỏ qua con số, chỉ tin vào bài giảng gốc. | Dùng score làm bộ lọc (score thấp mới kiểm tra). | **Phân kỳ:** Con số phần trăm gây hiểu lầm hoặc bị xem nhẹ nếu thiếu văn bản giải thích lý do cụ thể. |
| **Ranh giới tương tác Human–AI** | AI đề xuất khung, Người duyệt và sửa. | Người tự viết khung, AI chỉ giải thích khi bí. | AI tạo toàn bộ, Người chỉ can thiệp khi có lỗi. | **Hội tụ cốt lõi:** Cả 3 người đều yêu cầu AI **không được phép chốt dữ liệu đơn phương** mà luôn phải để mở khả năng chỉnh sửa và phục hồi. |

---

## 4. Diễn tập Xác định Ranh giới Tương tác Human–AI (Mock Boundary)

```text
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                             MOCK HUMAN–AI DECISION BOUNDARY MATRIX                               │
├──────────────────────────────────────┬───────────────────────────────────────────────────────────┤
│ Phần Người dùng muốn AI làm thay    │ • Trích xuất các ý chính thô từ bài giảng dài              │
│ (AI Autonomous Zone)                 │ • Khởi tạo bộ câu hỏi Flashcard dự thảo                   │
│                                      │ • Giải thích các thuật ngữ khó theo yêu cầu               │
├──────────────────────────────────────┼───────────────────────────────────────────────────────────┤
│ Phần Người dùng yêu cầu được hỏi     │ • Đưa nội dung vào bộ ghi chú chính thức                  │
│ (Human-in-the-Loop Gate)             │ • Quyết định câu từ và độ dài của ghi chú                 │
│                                      │ • Chọn lọc các câu hỏi ôn thi quan trọng                  │
├──────────────────────────────────────┼───────────────────────────────────────────────────────────┤
│ Phần Cấm AI tự quyết định            │ • Tự động ghi đè hoặc xóa các ghi chú của người học       │
│ (Forbidden AI Autonomy)              │ • Khóa dữ liệu không cho phép chỉnh sửa sau khi tạo       │
│                                      │ • Tự động xóa lịch sử đối chiếu nguồn                     │
└──────────────────────────────────────┴───────────────────────────────────────────────────────────┘
```

---

## 5. Diễn tập Lập luận và Chốt 01 Next Change (Mock Traceability Chain)

```text
OBSERVED (Quan sát giả lập):
- Tường và Hòa chỉ mở Citation khi gặp điểm nghi ngờ hoặc Certainty Score thấp.
- Phương chỉ tin vào bài giảng gốc và coi Certainty Score phần trăm là con số vô nghĩa.
- Tường hiểu lầm điểm số "92%" là xác suất đúng 92%.

PATTERN (Quy luật nhận diện):
- Người học không kiểm tra toàn bộ trích dẫn (Verification Fatigue).
- Điểm Certainty Score tính theo phần trăm đơn thuần gây hiểu nhầm toán học hoặc bị bỏ qua.
- Hành vi kiểm tra nguồn chỉ xảy ra hiệu quả khi có "Chỉ báo nghi ngờ có ngữ cảnh" (Contextual Verification Cue).

INTERPRETATION (Diễn giải):
- Rào cản lớn nhất của việc xác thực AI không phải là thiếu nút mở nguồn, mà là thiếu cơ chế chỉ dẫn người học chính xác câu nào cần kiểm tra và tại sao câu đó lại không chắc chắn.

DECISION (Quyết định thiết kế):
- Thay thế chỉ số phần trăm trừu tượng bằng "Hệ thống Cảnh báo Xác thực Thông minh" gắn trực tiếp vào từng câu gợi ý, phân loại rõ ràng: (1) Trích nguyên văn bài giảng, (2) Khái quát hóa, (3) Khái niệm suy diễn cần đối chiếu.

ONE NEXT CHANGE (Duy nhất 01 thay đổi tiếp theo):
Tái thiết kế thanh hiển thị bằng chứng thành "Giao diện Chỉ dẫn Xác thực theo Ngữ cảnh" (Contextual Verification Cue): Thay thế Certainty Score phần trăm bằng 3 mức nhãn văn bản tường minh [Trích nguyên văn / Khái quát / Cần kiểm tra nguồn] kèm đoạn trích đối chiếu 1 dòng hiển thị ngay dưới thẻ gợi ý mà không bắt buộc phải mở Drawer riêng.
```

---

## 6. Kết luận Kiểm toán Diễn tập (Dry-Run Audit Verification)

- **Biểu mẫu kiểm thử:** Đạt 100% độ bao quát các tình huống biên (Edge cases).
- **Quy trình tổng hợp:** Đã chứng minh khả năng xử lý bất đồng quan điểm không thiên vị (Divergence Handling).
- **Tuân thủ Academic Integrity:** Toàn bộ dữ liệu này được cô lập trong `docs/mock-testing-dry-run.md`.

```text
GATE 1: PASS
GATE 2: PASS
GATE 3: PASS
GATE 4: PASS
GATE 5: BLOCKED (Bảo lưu trạng thái — Chờ nạp dữ liệu từ 3 buổi kiểm thử thực tế)
```
