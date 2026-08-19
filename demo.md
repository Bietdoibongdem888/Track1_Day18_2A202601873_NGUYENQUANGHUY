# Kịch bản Demo Sản phẩm: VLearn AI Study Assistant

Tài liệu này là kịch bản giới thiệu và trình bày sản phẩm **VLearn AI Study Assistant** dành cho khán giả, thầy cô hoặc hội đồng (không phải kịch bản dành cho tester). Kịch bản tập trung làm nổi bật **Nỗi đau của người học** và **3 phương án tương tác Human–AI (Option A, B, C)** để giải quyết nỗi đau đó.

---

## 1. Mở đầu: Đặt Vấn đề & Nỗi đau của Người học (Painpoints)

*   **Lời dẫn:** *"Chào mọi người. Khi tự học trực tuyến với các bài giảng dài 60 - 90 phút (ví dụ như bài giảng về thuật toán Raft & Paxos trong Hệ phân tán), người học thường gặp 3 vấn đề lớn:"*
    1.  **Phân mảnh & Mất ngữ cảnh:** Chụp ảnh slide, ghi chép vội ra app ngoài, dẫn đến việc lướt tìm mỏi mắt khi cần ôn tập mà không nhớ đoạn ghi chú đó gắn liền với phần nào trong bài giảng gốc.
    2.  **Ngại viết câu lệnh (Prompt Friction):** Dùng các chatbot thông thường đòi hỏi người học phải tự suy nghĩ cách viết câu lệnh (prompt) phức tạp khi đang mệt mỏi.
    3.  **Hoang mang vì AI 'bịa chữ' (Hallucinations):** Sợ AI tự động tạo ghi chú sai lệch kiến thức kỹ thuật, không có cách nào đối chiếu nhanh để đi thi.
*   **Giới thiệu giải pháp:** *"Đó là lý do chúng tôi phát triển **VLearn AI Study Assistant**. Thay vì áp đặt một cách dùng duy nhất, chúng tôi thiết kế **3 phương án tương tác với AI** để người học tự do lựa chọn theo nhu cầu kiểm soát và áp lực thời gian của mình."*

---

## 2. Phần chính: Demo 3 Phương án Tương tác (A - B - C)

### BƯỚC 1: Option A — Người dùng chủ động, AI hỗ trợ theo yêu cầu (User-Led Manual Assist)
*   **Thao tác trên màn hình:**
    1. Bấm chọn **Option A**.
    2. Trình diễn giao diện: Cột trái là bản ghi bài giảng (Transcript) phân đoạn, cột giữa là khung ghi chú cá nhân trống, cột phải là bộ thẻ ghi nhớ trống.
    3. Nhấp chọn một đoạn bài giảng (ví dụ: `§2.1 Raft Design Philosophy`) và bấm nút **"Tóm tắt đoạn này"** hoặc **"Tạo Flashcard từ đoạn này"**.
*   **Lời thoại thuyết minh:**
    *   *"Phương án đầu tiên là **Option A**. Ở đây, người học giữ **100% quyền làm chủ**. AI hoàn toàn thụ động (chỉ chạy khi được ra lệnh).*
    *   *Người học tự đọc bài giảng, tự gõ ghi chú. Khi gặp đoạn nào khó hoặc dài, họ chỉ cần bôi đen hoặc click chọn phân đoạn đó rồi gọi AI hỗ trợ tóm tắt hoặc tạo flashcard tại chỗ.*
    *   ***Điểm cộng:** Người học kiểm soát tuyệt đối, tài liệu không bị rác.*
    *   ***Đánh đổi:** Tốn công sức thao tác thủ công, không phù hợp khi cần ôn tập cực kỳ nhanh."*

---

### BƯỚC 2: Option C — AI tự động hóa trọn gói (Autonomous AI Study Kit Generator)
*   **Thao tác trên màn hình:**
    1. Bấm sang tab **Option C**.
    2. Chỉ vào cột ghi chú và flashcards đã được AI tự động tạo sẵn 100% ngay khi mở trang.
    3. Bấm mở **Bảng kiểm toán thay đổi (Diff Audit Console)** ở góc trên để hiển thị so sánh văn bản xanh/đỏ toàn màn hình.
    4. Trình diễn nút **1-Click Rollback** (Hủy thay đổi) để đưa tài liệu về trạng thái trống ban đầu.
*   **Lời thoại thuyết minh:**
    *   *"Bây giờ, hãy sang cực đoan thứ hai: **Option C — AI Tự động hóa trọn gói**. Phương án này cực kỳ thích hợp cho tình huống 'sát giờ thi' cần tốc độ.*
    *   *Ngay khi mở bài giảng, AI tự động quét toàn bộ transcript để tạo sẵn bộ ghi chú và flashcards trong 1 giây. Người học không cần gõ một chữ nào.*
    *   *Để bảo vệ người học khỏi lỗi bịa đặt của AI, chúng tôi tích hợp **Bảng kiểm toán Diff Audit** giúp chỉ ra chính xác câu chữ nào AI tự thêm (màu xanh) hoặc rút gọn (màu đỏ) so với bài giảng gốc, kèm theo nút **Rollback** để hủy bỏ tức thì nếu AI làm sai.*
    *   ***Điểm cộng:** Tốc độ tức thì.*
    *   ***Đánh đổi:** Dễ khiến người học rơi vào tâm lý ỷ lại (Automation Bias) và bị ngợp thông tin."*

---

### BƯỚC 3: Option B — Đồng sáng tạo (Interactive Co-Creation Workbench)
*   **Thao tác trên màn hình:**
    1. Bấm sang tab **Option B**.
    2. Chỉ vào các gợi ý (Suggestions) của AI bên cột trái đang ở trạng thái chờ duyệt.
    3. Chỉ vào **Bản xem trước khác biệt thu nhỏ (Compact Diff Preview)** (phần text highlight xanh/đỏ ngay dưới từng thẻ gợi ý).
    4. Chỉ vào **Điểm tin cậy (Certainty Score)** màu xanh/vàng/đỏ trên các thẻ.
    5. Click vào chip dẫn nguồn **§2.3** của Gợi ý số 3 để mở Modal đối chiếu văn bản bài giảng gốc.
    6. Nhấp chuột sửa trực tiếp một từ trên thẻ gợi ý số 3 (ví dụ: sửa *"giải quyết triệt để"* thành *"hạn chế tối đa"*), sau đó bấm **Accept (Chấp nhận)** để đưa sang cột ghi chú chính thức bên phải.
    7. Cuộn xuống Gợi ý số 4 (Điểm tin cậy thấp - 58%) và bấm **Reject (Từ chối)**.
*   **Lời thoại thuyết minh:**
    *   *"Và đây là **Option B — Workbench Đồng sáng tạo**, phương án được 2/3 người dùng lựa chọn nhiều nhất vì đạt được sự cân bằng hoàn hảo.*
    *   *AI đề xuất sẵn bản thảo dưới dạng các thẻ gợi ý, nhưng người học mới là người chốt. Người học sẽ duyệt từng ý (Granular Review) để vừa đọc, vừa tiếp thu kiến thức.*
    *   *Hãy nhìn vào Gợi ý số 3, hệ thống hiển thị **Compact Diff Preview** ngay dưới thẻ. Chúng ta thấy chữ đỏ bị bỏ đi là 'hạn chế', và chữ xanh AI thêm vào là 'giải quyết triệt để'. Nhận thấy AI đang suy diễn hơi quá đà, chúng ta bấm vào chip nguồn **§2.3** để đối chiếu dòng gốc trong bài giảng.*
    *   *Sau khi xác nhận bài giảng gốc chỉ nói là 'hạn chế', chúng ta sửa trực tiếp lỗi này ngay trên thẻ gợi ý rồi bấm **Accept**. Ý kiến đó lập tức được đưa vào ghi chú chính thức.*
    *   *Với gợi ý số 4, AI bịa ra kiến thức Byzantine Fault Tolerance không có trong bài, hệ thống cảnh báo điểm tin cậy thấp (58%), chúng ta chỉ cần bấm **Reject** để loại bỏ hoàn toàn.*
    *   *Qua đó, người học 'học thụ động một cách chủ động' – AI chuẩn bị bài, con người kiểm duyệt và học sâu."*

---

## 3. Kết luận: Triết lý Thiết kế Tương tác (Human–AI Design Philosophy)

*   **Lời kết:**
    *   *"Qua việc trình diễn 3 phương án A, B, C, chúng tôi rút ra bài học cốt lõi: **Niềm tin của con người vào AI không đến từ việc AI thông minh hay tự làm hết mọi thứ. Niềm tin đến từ:**
        1.  **Tính minh bạch (Transparency):** Dẫn nguồn chính xác đến từng dòng bài giảng.
        2.  **Khả năng rà soát (Reviewability):** Nhìn thấy ngay AI đã sửa đổi gì qua Compact Diff.
        3.  **Tính khả đảo (Reversibility):** Luôn cho phép chỉnh sửa trực tiếp và Rollback dễ dàng.
    *   *VLearn AI Study Assistant giúp học viên học nhanh hơn nhưng vẫn giữ vững **quyền làm chủ nhận thức** của mình. Xin cảm ơn mọi người đã theo dõi!"*
