# Prototype Test Plan & Facilitation Protocol

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design
**Case Continuity:** `Case B — AI Notes: Personal Learning Notes` (Day 17)
**Facilitators:** Nguyễn Quang Huy (`2A202601873`) & Lăng Thị Phương Huế (`2A202601915`)
**Target Participants:** Active Online Learners (Học viên trực tuyến chủ động ghi chép, chụp màn hình, lưu tài liệu bài giảng).

---

## 1. Relevant-Context Warm-up Question (Tối đa 2 phút)

> *"Gần đây khi tự học các bài học trực tuyến có nội dung dài và phức tạp, bạn thường lưu giữ lại các ý chính, công thức hoặc câu hỏi phát sinh bằng cách nào? Khi cần tìm lại các thông tin đó để làm bài tập hay ôn tập, bạn đã từng gặp khó khăn gì chưa?"*

*Mục đích:* Kích hoạt trải nghiệm thực tế của tester về nỗi đau lưu trữ và truy xuất dấu vết học tập (learning traces) mà không định hướng vào bất kỳ giao diện hay giải pháp AI cụ thể nào.

---

## 2. Outcome-Based Task (Nhiệm vụ kiểm thử hướng kết quả)

> **Tình huống & Nhiệm vụ cho Tester:**
> *"Giả sử bạn đang ôn tập một bài giảng kỹ thuật phức tạp (ví dụ bài giảng về Thuật toán đồng thuận Raft vs. Paxos).
> Hãy trải nghiệm lần lượt từng phương án (Option A, Option B, Option C) để tạo ra một bộ ghi chú tóm tắt gồm 3-4 ý chính và tối thiểu 2 thẻ flashcard ôn tập mà bạn cảm thấy tin cậy, chính xác và dễ dàng đối chiếu lại nguồn bài giảng nhất."*

> [!NOTE]
> Tuyệt đối không mô tả thao tác bấm nút ("Hãy mở tab B rồi bấm nút Generate"). Tester dùng cùng một nhiệm vụ cho cả 3 phương án A/B/C.

---

## 3. Observation Focus (5 Trọng tâm quan sát hành vi)

1. **Hành động đầu tiên (First Action):** Tester bắt đầu bằng việc đọc transcript, bấm thử AI, hay tìm kiếm nút điều khiển?
2. **Khựng lại / Hiểu lầm (Hesitation / Misunderstanding):** Tester có bị bối rối về vai trò của AI, ý nghĩa các con số độ tin cậy, hay cách thêm ghi chú không?
3. **Đọc hay Bỏ qua bằng chứng (Evidence Read vs. Ignored):** Tester có nhấp vào chip nguồn (§1.1, §2.3) hoặc xem trích dẫn gốc để đối chiếu không, hay tin tưởng chấp nhận toàn bộ?
4. **Hiệu chỉnh & Phục hồi (Correction / Recovery):** Khi gặp ý chưa đúng hoặc không thích, tester xử lý thế nào (tự sửa, bấm xóa, rollback, hay bỏ qua)?
5. **Lựa chọn phương án & Đánh đổi (Option Choice & Trade-off):** Tester chọn A, B hay C và giải thích sự đánh đổi giữa thời gian bỏ ra và mức độ an tâm như thế nào?

---

## 4. Facilitation Script (Kịch bản dẫn dắt trung lập)

### Lời mở đầu
> *"Chào bạn, hôm nay nhóm mình đang thử nghiệm ba cách thiết kế tương tác khác nhau giữa người học và AI cho trợ lý học tập VLearn AI Notes. Buổi thử nghiệm này không nhằm đánh giá bạn, mà là để đánh giá các thiết kế của nhóm.
> Không có câu trả lời nào là đúng hay sai. Bạn hãy tự do thao tác trên màn hình và vui lòng **nói to suy nghĩ của mình (think-aloud)** trong suốt quá trình sử dụng. Mình sẽ quan sát và cố gắng không can thiệp hay hướng dẫn thao tác."*

### Câu ứng cứu trung lập (Rescue Lines)
- *"Bạn cứ thoải mái nói to điều bạn đang nghĩ nhé."*
- *"Theo bạn thì phần này nên hoạt động như thế nào?"*
- *"Bạn dự định sẽ làm gì tiếp theo trên màn hình?"*
- *"Điều gì trên màn hình khiến bạn đang phân vân?"*

> [!WARNING]
> **Cấm sử dụng các câu hỏi dẫn dắt (Leading Questions):**
> ❌ *"Bạn có thấy AI này thông minh không?"*
> ❌ *"Phương án B có phải là xịn nhất không?"*
> ❌ *"Bạn có thích tính năng đối chiếu nguồn này không?"*

---

## 5. Post-Test Compare Questions (Phỏng vấn so sánh sau khi thử cả 3 Option)

1. *"Sau khi đã trải nghiệm cả 3 phương án A, B và C với cùng một bài giảng, nếu phải ôn thi thật cho ngày mai, bạn sẽ chọn dùng phương án nào? Vì sao?"*
2. *"Trong quy trình ôn tập, bạn muốn tự tay làm phần việc nào và muốn giao cho AI chủ động làm phần việc nào?"*
3. *"Ở phương án mà bạn vừa chọn, có điểm nào khiến bạn vẫn cảm thấy chưa thực sự thoải mái hoặc lo lắng không?"*

---

## 6. Test Order & Counterbalancing (Kiểm soát thiên kiến thứ tự)

Để giảm thiểu sai số do thứ tự trải nghiệm (Order Effect Bias), nhóm phân bổ thứ tự kiểm thử theo ma trận xoay vòng:
- **Session 1 (Facilitator: Nguyễn Quang Huy):** Thứ tự `A → B → C`
- **Session 2 (Facilitator: Lăng Thị Phương Huế):** Thứ tự `B → C → A`
- **Session 3 (Co-facilitated / Independent Tester):** Thứ tự `C → A → B`

Sau mỗi phương án, facilitator nhắc tester bấm nút **🔄 Reset Scenario** ở góc trên bên phải để xóa sạch dữ liệu phiên trước và đưa kịch bản về trạng thái ban đầu.
