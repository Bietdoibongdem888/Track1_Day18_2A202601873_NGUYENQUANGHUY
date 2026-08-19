# AI Support Log — Lăng Thị Phương Huế

## Student Information
- **Họ và tên:** Lăng Thị Phương Huế
- **Mã học viên (MHV):** `2A202601915`
- **Track & Day:** Track 1 — Day 18 (Multiple Prototypes — Human–AI Design)
- **Primary Ownership:** Option B (Human + AI Co-Creation Workbench), Human–AI Decision Design, Facilitator Session 2 & Test Protocol

---

## 1. AI đã giúp tôi ở đâu? (Where AI Helped)

- **Thiết kế ma trận Quyết định Human–AI:** Hỗ trợ rà soát 4 khía cạnh tương tác cốt lõi (Expectation, Role & Agency, Evidence & Uncertainty, Control & Recovery) cho từng phương án theo đúng chuẩn mực thiết kế Human–AI Interaction.
- **Xây dựng cơ chế hiển thị độ không chắc chắn (Uncertainty Visualization):** Cùng AI thảo luận cách biểu diễn các mức độ tin cậy trích xuất (Certainty Scores: 95% High, 82% Medium, 58% Warning) trên từng thẻ ghi chú của Option B để người học dễ nhận diện các điểm cần kiểm tra lại.
- **Xây dựng kịch bản kiểm thử (Test Protocol & Facilitation Script):** Hỗ trợ soạn thảo bộ câu hỏi khởi động bối cảnh không dẫn dắt (non-leading) và 17 câu hỏi phỏng vấn sau trải nghiệm (Post-test interview).
- **Hỗ trợ bóc tách & Tổng hợp dữ liệu thực nghiệm:** Hỗ trợ cấu trúc các bản ghi chép quan sát hành vi, phát biểu Think-Aloud và đối chiếu ma trận đa phiên giữa Session 1, Session 2 và Session 3.
- **Xây dựng thành phần giao diện Option B & Cửa sổ đối chiếu nguồn (Evidence Drawer):** Cùng bạn Huy phối hợp hoàn thiện component hiển thị trích dẫn song song giúp người học dễ dàng so sánh giữa câu tóm tắt của AI và đoạn văn gốc của bài giảng.

---

## 2. AI sai, hời hợt hoặc làm options giống nhau ở đâu? (Where AI Fell Short)

- **Thiếu tính linh hoạt trong tương tác đồng sáng tạo:** Phiên bản đầu của Option B do AI gợi ý chỉ cho phép người dùng tick chọn (accept/reject) mà không có chỗ để người dùng nhập prompt bổ sung nhằm cùng AI viết lại hoặc mở rộng các ý trọng tâm.
- **Hiển thị độ tin cậy thiếu ngữ cảnh:** AI đề xuất dùng các con số ngẫu nhiên không có giải thích lý do tại sao một mệnh đề lại có điểm tin cậy thấp, dễ gây hiểu lầm cho người học.
- **Xu hướng tạo câu hỏi phỏng vấn mang tính dẫn dắt:** Khi soạn kịch bản phỏng vấn, AI ban đầu đưa ra các câu hỏi như "Bạn thấy giao diện nào đẹp và dễ dùng nhất?", vi phạm nguyên tắc nghiên cứu trải nghiệm người dùng trung lập.
- **Có xu hướng áp đặt kết luận biểu quyết đa số:** AI ban đầu đề xuất kết luận "Option B là phương án chiến thắng tuyệt đối vì có 2/3 người chọn", bỏ qua nhu cầu thiết thực về tốc độ của bạn Phương ở Option C.

---

## 3. Tôi đã tự sửa hoặc quyết định lại điều gì? (Personal Corrections & Decisions)

- **Bổ sung thanh công cụ Co-Create Direction trong Option B:** Tôi đã thiết kế thêm khung nhập liệu `💡 Chỉ dẫn điều chỉnh cho AI (Co-create Prompt)` và bộ lọc `Chỉ hiển thị các ý cần kiểm tra (< 90%)`, biến Option B thành một không gian làm việc đồng sáng tạo thực thụ giữa người học và AI.
- **Gắn nhãn giải thích chi tiết cho từng cấp độ Certainty:** Tôi đã quy định rõ: Nhãn xanh (High) là câu trùng khớp trực tiếp từ ngữ; Nhãn vàng (Medium) là câu khái quát hóa từ nhiều đoạn; Nhãn đỏ (Warning) là câu có nguy cơ suy diễn ngoài bài giảng (hallucination), kèm văn bản cảnh báo trực tiếp trong thẻ.
- **Trực tiếp điều phối Session 2 & đồng điều phối Session 3:** Tôi đã trực tiếp phỏng vấn bạn Đinh Lê Quỳnh Phương (`2A202601865`) theo thứ tự `B → C → A` và cùng bạn Huy phỏng vấn bạn Đặng Đức Hòa (`2A202601351`) theo thứ tự `C → A → B`.
- **Tổng hợp ranh giới tương tác Human–AI:** Tôi đã cùng bạn Huy phân tích sâu sự đối lập giữa việc bạn Phương đánh giá cao Bảng Diff và việc bạn Tường bị ngợp bởi Diff toàn màn hình để đề xuất *Compact Diff Preview* tích hợp trong Option B.
- **Đóng góp chung vào Option C:** Cùng bạn Huy định hình Bảng kiểm toán thay đổi (Diff Audit Console) và thiết lập cơ chế 1-Click Rollback để bảo vệ quyền kiểm soát tối cao của người dùng.
