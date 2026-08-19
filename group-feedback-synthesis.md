# Group Feedback Synthesis — Track 1 Day 18

**Team Members:**
- Nguyễn Quang Huy (MHV: `2A202601873`) — Primary Owner Option A & Shared Architecture
- Lăng Thị Phương Huế (MHV: `2A202601915`) — Primary Owner Option B & Human–AI Decision Design

---

## 1. Phương pháp & Bối cảnh Thử nghiệm (Methodology & Protocol)

- **Case Continuity:** Tiếp nối trực tiếp `Case B — AI Notes: Personal Learning Notes` từ Day 17 ([`Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy`](https://github.com/Bietdoibongdem888/K3-Track1-DAY17-2A202601873-NguyenQuangHuy)).
- **Dữ liệu kiểm thử mẫu (Prototype Fixture):** Bài giảng kỹ thuật Hệ phân tán (*Distributed Systems: Raft vs. Paxos Consensus Algorithms*).
- **Quy trình xoay vòng (Counterbalancing Matrix):**
  - **Session 1 (Cao Các Tường — `2A202601236`, Facilitator: Nguyễn Quang Huy):** `Option A → 🔄 Reset → Option B → 🔄 Reset → Option C`
  - **Session 2 (Đinh Lê Quỳnh Phương — `2A202601865`, Facilitator: Lăng Thị Phương Huế):** `Option B → 🔄 Reset → Option C → 🔄 Reset → Option A`
  - **Session 3 (Đặng Đức Hòa — `2A202601351`, Facilitator: Huy & Huế):** `Option C → 🔄 Reset → Option A → 🔄 Reset → Option B`
- **Nguyên tắc phân tích:** Không đánh giá thắng thua thuần túy dựa trên số phiếu biểu quyết đa số (Majority Voting), mà tập trung giải mã **cơ chế nhận thức (Cognitive Mechanisms)**, **nhu cầu kiểm soát** và **đánh đổi thực tế** của người học.

---

## 2. Multi-Session Comparative Matrix (Ma trận Đối chiếu Đa phiên)

| Khía cạnh quan sát | Session 1: Cao Các Tường (`2A202601236`) | Session 2: Đinh Lê Quỳnh Phương (`2A202601865`) | Session 3: Đặng Đức Hòa (`2A202601351`) | Quy luật Tổng hợp Đa phiên (Cross-Session Pattern) |
|---|---|---|---|---|
| **Thứ tự thực nghiệm** | `A → B → C` | `B → C → A` | `C → A → B` | *Counterbalanced 100% nhằm giảm thiểu tối đa sai số do thứ tự (Order effect).* |
| **Phản ứng với Option A (Manual ASK)** | Bối rối 4 giây trước trang trắng, ngại công sức gõ prompt. | Thấy nhàm chán, giống hệt ChatGPT web thông thường. | Thấy an toàn, đúng ý nhưng thừa nhận tốn thời gian nghĩ câu lệnh. | **Hội tụ:** Option A tạo gánh nặng nhận thức lớn (Cold-start friction & Prompt formulation cost) khi người học đang vội. |
| **Phản ứng với Option B (Co-create SUGGEST)** | Thích nút `Chấp nhận gợi ý`, tự sửa 1 ý thiếu, kiểm tra citation. | Rất yên tâm nhờ chip trích dẫn mở ra đúng dòng tài liệu gốc. | Đọc kỹ từng ý, bấm duyệt từng mục giúp vừa đọc vừa học bài. | **Hội tụ mạnh mẽ:** Cơ chế gợi ý sẵn kết hợp duyệt từng hạt (Granular per-item review) mang lại cảm giác cân bằng tối ưu giữa tốc độ và sự yên tâm. |
| **Phản ứng với Option C (Autonomous ACT)** | Giật mình vì AI làm quá nhanh, cảm giác mất quyền sở hữu bài viết; bấm Rollback 1 lần. | Ban đầu hoảng nhưng an tâm ngay nhờ Bảng so sánh Diff Audit rõ ràng; ước tính tiết kiệm 80% thời gian (self-reported). | Bấm ngay nút Rollback để xóa sạch nội dung AI tự tạo vì sợ không hiểu bài thì không đi thi được. | **Phân kỳ sâu sắc:** Tự động hóa ồ ạt gây mất quyền sở hữu nhận thức với người muốn học sâu (Tường, Hòa), nhưng lại là giải pháp cứu cánh với người cần ôn cấp tốc có công cụ Diff hỗ trợ (Phương). |
| **Cơ chế tạo dựng niềm tin (Trust Mechanism)** | Đối chiếu nguồn + Quyền tự chỉnh sửa + Quyền bấm chấp nhận. | Trích dẫn mở ra dòng bài giảng gốc + Bảng Diff Audit xanh/đỏ trực quan. | Đọc duyệt từng mục + Quyền Rollback xóa sạch khi AI lạm quyền + Tự sửa văn phong. | **Hội tụ:** Niềm tin không đến từ sự thông minh của AI mà đến từ **tính minh bạch (Transparency)**, **khả năng rà soát (Reviewability)** và **tính khả đảo (Reversibility)**. |
| **Cơ chế phục hồi đã dùng (Recovery)** | Dùng nút `1-Click Rollback` 1 lần và chỉnh sửa inline trực tiếp. | Rà soát Bảng `Diff Audit` để kiểm toán thay đổi. | Bấm ngay `1-Click Rollback` để hủy toàn bộ thay đổi của AI. | **Hội tụ:** Nút Rollback và Bảng Diff Audit là "chiếc phanh an toàn" bắt buộc phải có để người dùng dám thử nghiệm AI. |
| **Lựa chọn phương án cuối cùng** | **Option B** (Ranking: B > A > C) | **Option C** (Ranking: C > B > A) | **Option B** (Ranking: B > A > C) | **Tỷ lệ:** 2/3 chọn Option B, 1/3 chọn Option C, 0/3 chọn Option A. |
| **Lý do lựa chọn cốt lõi (Exact Quote)** | *"Option B đạt cân bằng tốt nhất: AI chủ động gợi ý khung bài, nhưng mình giữ quyền bấm chấp nhận."* | *"Cần tốc độ nhất khi sát ngày thi. Option C làm hết, mình chỉ cần kiểm tra lại qua bảng Diff trong 30 giây."* | *"Option B cho phép học thụ động một cách chủ động: AI nhắc bài, mình duyệt và tiếp thu kiến thức."* | **Bản chất:** Người học chọn phương án dựa trên sự cân đối giữa áp lực thời gian ôn thi và nhu cầu làm chủ kiến thức. |

---

## 3. Điểm Hội tụ & Phân kỳ Nhận thức (Convergence & Divergence)

### 3.1. Điểm Hội tụ (Cross-Session Convergence)
1. **Giá trị không thể thiếu của AI hỗ trợ:** Cả 3 người học đều từ chối một quy trình học tập thủ công 100% không có AI. Không ai chọn Option A làm phương án số 1.
2. **Gánh nặng của việc tự nghĩ câu lệnh (Prompting Friction):** Cả 3 tester (Tường: *"phải tự nghĩ câu lệnh thì hơi tốn công"*, Phương: *"chẳng khác gì ChatGPT web"*, Hòa: *"tốn thời gian suy nghĩ câu lệnh"*) đều chỉ ra rằng việc bắt người học tự nghĩ prompt khi đang mệt mỏi là một rào cản lớn.
3. **Tính bắt buộc của cơ chế kiểm soát và phục hồi:** Dù chọn B hay C, cả 3 người học đều yêu cầu phải có công cụ để xem AI đã làm gì (Trích dẫn nguồn, Diff) và đường lui khi AI làm sai (Edit trực tiếp, Rollback).

### 3.2. Điểm Phân kỳ (Cross-Session Divergence)
1. **Sự đánh đổi giữa Tốc độ ôn thi và Quyền làm chủ nhận thức (Speed vs. Cognitive Ownership):**
   - Bạn **Phương (Chọn C)** ưu tiên tốc độ tối đa cho tình huống "sát ngày thi", chấp nhận AI làm hộ toàn bộ miễn là có bảng Diff Audit để rà soát nhanh trong 30 giây.
   - Bạn **Tường & Hòa (Chọn B)** coi trọng việc "vừa duyệt vừa học", sợ rằng nếu AI làm hết thì não bộ sẽ không tiếp thu được kiến thức để đi thi.
2. **Phản ứng với Bảng Diff Audit toàn màn hình:**
   - Với Phương, Bảng Diff Audit mang lại sự tự tin tuyệt đối.
   - Với Tường, Bảng Diff Audit của Option C chứa quá nhiều thông tin nhảy ồ ạt gây cảm giác ngợp và bất an.

---

## 4. Bằng chứng Trái ngược với Giả định Ban đầu (Evidence Against Expectations)

1. **Tự động hóa cao không đồng nghĩa với trải nghiệm tốt hơn:** Nhóm ban đầu giả định Option C sẽ được đa số sinh viên yêu thích vì tốc độ vượt trội. Thực tế, bạn Hòa đã phản ứng gay gắt (*"Xóa ngay! Chưa kịp hiểu bài mà nó đã tự viết xong..."*) và bạn Tường cảm thấy bị mất quyền làm chủ bài viết.
2. **Quyền kiểm soát thủ công không phải lúc nào cũng được chuộng:** Nhóm giả định Option A an toàn nhất sẽ được người dùng kỹ tính chọn. Thực tế, cả 3 tester đều xếp Option A ở nhóm dưới vì chi phí nghĩ câu lệnh quá tốn sức.
3. **Bảng Diff toàn màn hình có thể gây quá tải nhận thức:** Công cụ Diff của Option C giúp ích cho việc kiểm toán hàng loạt nhưng lại gây choáng ngợp nếu người dùng chỉ muốn xem xét từng ý nhỏ.

---

## 5. Ranh giới Tương tác Human–AI (Human–AI Boundary Matrix)

Dựa trên dữ liệu thực nghiệm từ 3 tester, nhóm xác lập ma trận phân định ranh giới tương tác chuẩn xác:

```text
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                HUMAN–AI DECISION BOUNDARY FRAMEWORK                                    │
├──────────────────────────────────────┬─────────────────────────────────────────────────────────────────┤
│ 1. Vùng AI được phép chủ động        │ • Tự động phân tích transcript và đề xuất khung bản thảo ban đầu │
│    (AI Autonomous Zone)              │ • Tự động trích xuất các trích dẫn liên quan (§1.1, §2.3)        │
│                                      │ • Tự động tạo câu hỏi gợi ý cho Flashcards                      │
├──────────────────────────────────────┼─────────────────────────────────────────────────────────────────┤
│ 2. Vùng Bắt buộc Người học phê duyệt │ • Bấm nút 'Chấp nhận gợi ý' (Accept) cho từng ý riêng lẻ         │
│    (Human-in-the-Loop Approval)      │ • Trực tiếp chỉnh sửa câu từ (Inline Edit) để khớp văn phong     │
│                                      │ • Kiểm toán các phần nội dung AI đã thêm/bớt qua Diff Preview    │
├──────────────────────────────────────┼─────────────────────────────────────────────────────────────────┤
│ 3. Vùng Nghiêm cấm AI can thiệp      │ • Tự động lưu hoặc công bố tài liệu mà không qua người duyệt    │
│    (Forbidden AI Autonomy)           │ • Tự động xóa hoặc ghi đè các ghi chú viết tay của người học    │
│                                      │ • Khóa dữ liệu không cho phép phục hồi (No Rollback lock)       │
└──────────────────────────────────────┴─────────────────────────────────────────────────────────────────┘
```

---

## 6. Lựa chọn Duy nhất 01 Thay đổi Thiết kế Tiếp theo (ONE NEXT CHANGE)

### Chuỗi Lập luận Dựa trên Bằng chứng Thực nghiệm (Traceability Chain):

```text
OBSERVED EVIDENCE (Bằng chứng quan sát thực tế):
- Cao Các Tường: Chọn Option B vì quyền duyệt từng hạt; cảm thấy Bảng Diff toàn màn hình của Option C quá nhiều thông tin gây ngợp.
- Đinh Lê Quỳnh Phương: Đánh giá rất cao Bảng Diff Audit trực quan vì giúp nhìn ra ngay AI đã thêm/bớt gì so với bài học gốc.
- Đặng Đức Hòa: Chọn Option B vì thích cơ chế "duyệt từng mục để vừa đọc vừa học", kiên quyết loại bỏ tự động hóa hàng loạt của Option C.

PATTERN & PROBLEM IDENTIFIED (Quy luật & Vấn đề nhận diện):
- Người học đánh giá cao sự minh bạch của Diff (từ Option C), nhưng lại cần cơ chế kiểm soát và duyệt từng hạt nhỏ (từ Option B).
- Bảng Diff toàn màn hình của Option C gây quá tải nhận thức khi có quá nhiều thay đổi cùng lúc.

INTERPRETATION & DECISION (Diễn giải & Quyết định):
- Thay vì bắt người dùng chọn giữa "Duyệt từng ý nhưng thiếu Diff trực quan (Option B)" hoặc "Có Diff nhưng bị ngợp tự động hóa toàn bộ (Option C)", giải pháp tối ưu là đưa cơ chế Diff thu nhỏ (Compact Diff Preview) vào trực tiếp từng thẻ gợi ý của Option B.

========================================================================================================
ONE NEXT CHANGE (Quyết định thay đổi duy nhất tiếp theo):
Tích hợp "Bản xem trước Khác biệt Thu nhỏ theo từng Gợi ý" (Per-Suggestion Compact Diff Preview) vào
khung làm việc Co-Creation của Option B: Trước khi bấm 'Chấp nhận' hoặc 'Từ chối', mỗi thẻ gợi ý sẽ
hiển thị trực tiếp phần văn bản được AI thêm (highlight xanh) hoặc cô đọng/lược bỏ (highlight đỏ) so với
đoạn transcript bài giảng gốc.
========================================================================================================

EXPECTED IMPACT (Tác động kỳ vọng):
Giúp người học rà soát và nắm bắt tức thì bản chất thay đổi của AI trong vòng vài giây trên từng ý nhỏ,
loại bỏ hoàn toàn cảm giác ngợp của Diff toàn màn hình mà vẫn bảo toàn 100% quyền làm chủ nhận thức.

WHAT WE ARE NOT CHANGING YET (Những gì nhóm chưa thay đổi):
- Không xóa bỏ Option A hay Option C (vẫn giữ nguyên làm các chế độ tùy chọn nâng cao).
- Không tự động hóa quy trình bấm nút Chấp nhận của Option B.
```

---

## 7. Giả thuyết Chưa thể Kết luận (Still Unproven Hypotheses)

1. **Hiệu quả ghi nhớ dài hạn (Long-term Retention):** Liệu người học sử dụng Option B có đạt điểm số kiểm tra thực tế cao hơn nhóm tự học thủ công (Option A) hay nhóm dùng AI-First (Option C) hay không?
2. **Hành vi khi bài học quá dài (Scalability):** Khi transcript bài giảng dài hơn 30 trang, liệu người học có duy trì việc đọc từng Compact Diff hay sẽ bấm "Chấp nhận tất cả" do mệt mỏi nhận thức?
3. **Mức độ phụ thuộc nhận thức (Cognitive Dependency):** Việc liên tục sử dụng AI gợi ý bản thảo có làm giảm khả năng tự tóm tắt và tư duy độc lập của sinh viên trong tương lai hay không?
