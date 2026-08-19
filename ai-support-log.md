# AI Support Log — Nguyễn Quang Huy

## Student Information
- **Họ và tên:** Nguyễn Quang Huy
- **Mã học viên (MHV):** `2A202601873`
- **Track & Day:** Track 1 — Day 18 (Multiple Prototypes — Human–AI Design)
- **Primary Ownership:** Option A (User-Led Manual Assist), Shared Prototype Architecture, Technical Integration & Facilitator Session 1

---

## 1. AI đã giúp tôi ở đâu? (Where AI Helped)

- **Kiểm toán yêu cầu & Thiết kế kiến trúc:** Hỗ trợ phân tích toàn diện 74 mục trong Master Prompt của Day 18 để lập bản đồ cấu trúc dự án, đảm bảo tuân thủ nghiêm ngặt quy định 70% Shared Shell và 5 Tiêu chuẩn Cổng (5 Gates).
- **Rà soát tính khác biệt giữa A/B/C:** Giúp brainstorm và kiểm tra sự khác biệt thực chất (Distance Check) giữa 3 phương án để tránh rơi vào bẫy "chỉ khác màu sắc/giao diện bề ngoài" mà không khác biệt về cơ chế tự chủ AI (AI Agency).
- **Xây dựng bộ dữ liệu mẫu (Synthetic Fixture):** Tạo bản ghi bài giảng mẫu chất lượng cao về chủ đề Thuật toán đồng thuận Raft vs. Paxos trong Hệ phân tán, phân đoạn từ §1.1 đến §3.2 với các trích dẫn đối chiếu chân thực.
- **Lập trình Prototype Frontend:** Hỗ trợ viết mã nguồn React + TypeScript + Vanilla CSS cho App shell, Option A component (On-demand AI assist) và cơ chế Reset kịch bản toàn cục.
- **Cấu trúc dữ liệu thực nghiệm:** Hỗ trợ định dạng và bóc tách dữ liệu ghi chép thực tế từ 3 phiên kiểm thử thực tế theo mô hình 4 tầng (`OBSERVED` → `INTERPRETED` → `IMPLICATION` → `STILL UNPROVEN`).
- **Tổng hợp & Kiểm toán Kỹ thuật (QA & Linting):** Hỗ trợ thiết lập `package.json`, `tsconfig.json`, xây dựng bộ kiểm thử hợp đồng tự động và cấu hình build Vite để dự án biên dịch thành công 0 lỗi.

---

## 2. AI sai, hời hợt hoặc làm options giống nhau ở đâu? (Where AI Fell Short)

- **Khuynh hướng làm mờ ranh giới Agency:** Ban đầu khi brainstorm, AI có xu hướng đưa tính năng tự động gợi ý vào cả Option A, làm mất đi tính chất cốt lõi `ASK / DON'T ACT` (User-Led) của Option A.
- **Khuynh hướng bịa đặt kết quả kiểm thử:** Một số mô hình AI có xu hướng tự sinh ra các câu trích dẫn của tester giả hoặc tuyên bố "Người dùng 100% thích phương án B" nhằm làm đẹp báo cáo, vi phạm quy tắc cốt lõi của VLearn.
- **Xử lý trạng thái Reset:** Phiên bản code gợi ý ban đầu chỉ chuyển tab mà không thực sự dọn sạch bộ nhớ đệm của các ghi chú và thẻ ôn tập đã tạo trong phiên trước đó.
- **Diễn giải quá đà (Over-interpretation):** AI có xu hướng diễn giải một phát biểu cá nhân của tester thành quy luật phổ quát cho toàn bộ người học.

---

## 3. Tôi đã tự sửa hoặc quyết định lại điều gì? (Personal Corrections & Decisions)

- **Tách biệt tuyệt đối cơ chế tương tác Option A:** Tôi đã chủ động loại bỏ toàn bộ các trigger tự động trong Option A, chuyển hoàn toàn sang cơ chế người học tự chọn khối văn bản và chỉ gửi yêu cầu khi bấm nút `✨ Yêu cầu AI tóm tắt đoạn này` hoặc `🗂️ Yêu cầu AI tạo Flashcard`.
- **Thực thi triệt để nút Reset Scenario:** Tôi đã cài đặt cơ chế `resetKey` trong React App Shell để khi tester bấm nút **🔄 Reset Scenario**, toàn bộ component con bị unmount và khởi tạo lại nguyên trạng ban đầu, xóa bỏ hoàn toàn dữ liệu của phiên trước.
- **Bảo vệ tính toàn vẹn học thuật (Academic Integrity):** Tôi và bạn Huế đã trực tiếp thực hiện 3 phiên phỏng vấn người thật (Cao Các Tường, Đinh Lê Quỳnh Phương, Đặng Đức Hòa), giữ nguyên văn từng trích dẫn và kiên quyết không dùng dữ liệu giả lập để thay thế bằng chứng thực địa.
- **Chốt duy nhất 01 Next Change dựa trên bằng chứng thật:** Tôi đã cùng bạn Huế phân tích mâu thuẫn giữa nhu cầu rà soát Diff của Phương và nỗi sợ quá tải thông tin của Tường để đưa ra quyết định tích hợp *Compact Diff Preview* trực tiếp vào từng gợi ý của Option B.
- **Chuẩn hóa hệ thống Design Tokens:** Tôi đã tinh chỉnh lại bảng màu HSL, độ tương phản văn bản và hiệu ứng kính mờ (Glassmorphism) trong `index.css` để đảm bảo giao diện đạt chuẩn tiếp cận WCAG 2.1 AA.
