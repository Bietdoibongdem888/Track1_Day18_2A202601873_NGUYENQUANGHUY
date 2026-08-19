# Prototype Test Plan & Facilitation Protocol

**Lab:** Track 1 Day 18 — Multiple Prototypes — Human–AI Design
**Case Continuity:** `Case B — AI Notes: Personal Learning Notes` (Day 17)
**Facilitators:** Nguyễn Quang Huy (`2A202601873`) & Lăng Thị Phương Huế (`2A202601915`)
**Target Participants:** Active Online Learners (Học viên trực tuyến chủ động ghi chép, chụp màn hình, lưu tài liệu bài giảng).

---

## 1. Verified Real Participants Roster (3 Testers)

| Session | Participant Name | Student ID / MHV | Primary Facilitator | Counterbalanced Order | Destination File |
|---|---|---|---|---|---|
| **Session 1** | **Cao Các Tường** | `2A202601236` | Nguyễn Quang Huy | `A → Reset → B → Reset → C` | [`prototype-feedback-note.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/prototype-feedback-note.md) |
| **Session 2** | **Đinh Lê Quỳnh Phương** | `2A202601865` | Lăng Thị Phương Huế | `B → Reset → C → Reset → A` | [`docs/feedback-hue.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/feedback-hue.md) |
| **Session 3** | **Đặng Đức Hòa** | `2A202601351` | Huy & Huế (Độc lập) | `C → Reset → A → Reset → B` | [`docs/feedback-tester3.md`](file:///c:/Users/Huy/Track1_Day18_2A202601873_NGUYENQUANGHUY/Track1_Day18_2A202601873_NGUYENQUANGHUY/docs/feedback-tester3.md) |

---

## 2. Relevant-Context Warm-up Questions (Trước khi cho xem Prototype)

1. *"Bình thường khi học online hoặc xem một bài giảng, bạn thường lưu lại những ý quan trọng, công thức hoặc phần chưa hiểu bằng cách nào? Bạn thường dùng ứng dụng hay công cụ nào?"*
2. *"Khi cần tìm lại những ghi chú hoặc tài liệu đó để làm bài hoặc ôn thi, bạn từng gặp khó khăn gì chưa? Bạn có thể kể lại một lần gần đây nhất không?"*
3. *"Khi sử dụng AI để hỗ trợ học tập, điều gì thường khiến bạn quyết định tin hoặc không tin kết quả mà AI đưa ra?"*

> [!NOTE]
> Tuyệt đối không nhắc trước các thuật ngữ: *citation, certainty score, hallucination, rollback, diff*. Hãy để người học tự bộc lộ tiêu chí tự nhiên của mình.

---

## 3. Outcome-Based Task & Think-Aloud Instructions

> **Nhiệm vụ cho Tester:**
> *"Giả sử ngày mai bạn cần ôn lại một bài học kỹ thuật về Raft và Paxos. Bạn sẽ được trải nghiệm ba cách khác nhau để tạo tài liệu ôn tập. Với mỗi cách, hãy cố gắng tạo một bộ tài liệu mà bạn cảm thấy đủ tin cậy để sử dụng, bao gồm: khoảng 3–4 ý chính và ít nhất 2 flashcards. Bạn cứ thao tác theo cách tự nhiên nhất."*

> **Yêu cầu Think-Aloud:**
> *"Trong suốt quá trình sử dụng, bạn hãy cố gắng nói thành tiếng mọi suy nghĩ xuất hiện: bạn đang tìm gì, bạn hiểu gì, bạn không hiểu gì, bạn đang kỳ vọng điều gì xảy ra, điều gì khiến bạn bị khựng lại, và điều gì làm bạn cảm thấy yên tâm hoặc không yên tâm."*

---

## 4. Observation Dimensions (Các khía cạnh quan sát cốt lõi)

1. **First Action:** Hành động đầu tiên ngay khi mở màn hình (đọc transcript, bấm AI, cuộn trang, gõ ghi chú thủ công...).
2. **Think-Aloud & Expectation vs. Reality:** Khoảng cách giữa kỳ vọng trước khi bấm nút và kết quả thực tế nhận được.
3. **Hesitation & Misunderstanding:** Điểm dừng lâu, thao tác lặp, hiểu sai vai trò nút hoặc nhãn giao diện.
4. **Evidence Checking Behavior:** Có mở citation, đọc bài giảng gốc, xem Certainty Score hay bỏ qua toàn bộ?
5. **Correction & Recovery:** Cách xử lý khi gặp nội dung chưa ưng ý (Edit, Delete, Reject, Rollback, Tra cứu nguồn).
6. **Facilitator Assistance Required:** Tester có cần người điều phối giải thích hoặc gỡ kẹt không?
7. **Evidence Against Expectation:** Ghi nhận mọi hành vi hoặc phản hồi trái ngược với giả định ban đầu của nhóm thiết kế.

---

## 5. Post-Test Comprehensive Interview Protocol (17 Câu hỏi chuyên sâu)

1. **Final Option Choice:** *"Nếu ngày mai bạn có bài kiểm tra thật và chỉ được chọn một trong A, B hoặc C, bạn sẽ chọn cách nào? Vì sao?"*
2. **Ranking:** *"Nếu xếp cả ba phương án theo mức độ phù hợp với cách học của bạn thì bạn xếp thế nào? Điều gì khiến phương án đứng cuối ở vị trí đó?"*
3. **User Control Boundary:** *"Trong toàn bộ quy trình này, phần nào bạn muốn tự mình kiểm soát?"*
4. **AI Control Boundary:** *"Phần nào bạn muốn AI chủ động làm giúp?"*
5. **Forbidden AI Autonomy:** *"Có phần nào bạn tuyệt đối không muốn AI tự quyết định không?"*
6. **Trust Trigger:** *"Khi AI tạo ra một nội dung, điều gì khiến bạn quyết định tin nó?"*
7. **Verification Trigger:** *"Điều gì khiến bạn muốn kiểm tra lại kết quả của AI?"*
8. **Main Concern:** *"Ở phương án bạn chọn, điều gì vẫn khiến bạn chưa hoàn toàn yên tâm?"*
9. **Main Friction:** *"Trong toàn bộ quá trình, bước nào khiến bạn bị khựng, khó hiểu hoặc cảm thấy mất công nhất?"*
10. **Emotional Response:** *"Có thời điểm nào khiến bạn cảm thấy đặc biệt bất ngờ, thoải mái, khó chịu hoặc không chắc chắn không?"*
11. **Perceived Trade-off:** *"Khi chọn phương án này, bạn cảm thấy mình được lợi điều gì và phải đánh đổi điều gì?"*
12. **One Desired Change:** *"Nếu chỉ được thay đổi đúng một điều trong phương án bạn chọn, bạn muốn thay đổi điều gì?"*
13. **Expectation Gap:** *"Có điều gì trong sản phẩm hoạt động khác với điều bạn kỳ vọng ban đầu không?"*
14. **Current Alternative:** *"Nếu không có sản phẩm này thì hiện tại bạn sẽ làm công việc này bằng cách nào?"*
15. **Adoption Scenario:** *"Trong tình huống nào bạn thực sự nghĩ mình sẽ sử dụng một công cụ như thế này?"*
16. **Non-Adoption Scenario:** *"Có tình huống nào bạn sẽ không muốn dùng nó không?"*
17. **Open Closing:** *"Có điều gì về trải nghiệm vừa rồi mà bạn nghĩ quan trọng nhưng mình chưa hỏi không?"*

---

## 6. Neutral Facilitation & Rescue Lines (Quick Response Card)

Khi tester hỏi hoặc gặp khó khăn, facilitator sử dụng bộ câu hỏi phản hồi trung lập:
- *"Theo bạn thì bước tiếp theo nên là gì?"*
- *"Bạn đang tìm chức năng gì trên màn hình?"*
- *"Khi nhìn nút đó, bạn nghĩ nó dùng để làm gì?"*
- *"Bạn đang kỳ vọng điều gì sẽ xảy ra trước khi bấm?"*
- *"Điều gì khiến bạn phân vân hoặc khựng lại lúc này?"*
- *"Không có thao tác nào là đúng hay sai trong buổi test này, bạn cứ thao tác theo cách tự nhiên nhất."*

> [!WARNING]
> Tuyệt đối không gợi ý ("Bấm Generate đi", "Xem citation đi") hoặc bộc lộ đánh giá cá nhân ("Option B là tốt nhất") trong suốt buổi thử nghiệm.

---

## 7. Scenario Reset Requirement

Sau mỗi Option:
1. Bấm nút **🔄 Reset Scenario** ở Header trên cùng bên phải.
2. Kiểm tra toàn bộ state đã được cách ly sạch sẽ: Ghi chú cá nhân bị xóa, nội dung AI bị hủy, bộ lọc reset về mặc định.
3. Chuyển sang Option tiếp theo theo đúng thứ tự Counterbalancing của phiên đó.
