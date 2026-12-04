# Hệ thống Đặt phòng & Quản lý Tiện ích Thiết bị (`@tlu.edu.vn`)

> Tài liệu đề xuất ý tưởng dự án, phân tích số lượng chức năng cần làm, kế hoạch triển khai và dự toán chi phí dựa trên yêu cầu **Nhóm Tiện ích** trong **Rổ 12 Ý Tưởng Ban Đầu**.

---

## 1. Ý tưởng dự án

### Bối cảnh & Mục tiêu
Tại trường đại học (định danh tài khoản `@tlu.edu.vn`), nhu cầu mượn/đặt phòng học, phòng họp, phòng hội thảo diễn ra thường xuyên. Nếu chỉ dừng ở mức đặt phòng cơ bản, người dùng vẫn gặp nhiều bất tiện: không biết phòng nào có máy chiếu còn dùng tốt, khó tổng hợp dữ liệu lịch sử ra Excel, hay quên giờ sử dụng phòng, và ban quản trị không nắm được thiết bị phòng nào đang hỏng.

### Đề xuất giải pháp
Xây dựng **Hệ thống Đặt phòng Thông minh (tập trung Nhóm Tiện ích)** — mở rộng trực tiếp trên nền tảng đặt phòng cơ bản để tối ưu trải nghiệm cho giảng viên/sinh viên (`@tlu.edu.vn`) và bộ phận quản lý cơ sở vật chất:
1. **Lọc phòng theo máy chiếu & thiết bị:** Tìm nhanh phòng đáp ứng đúng nhu cầu giảng dạy/hội thảo (có máy chiếu, tình trạng hoạt động tốt, âm thanh, điều hòa...).
2. **Xuất Excel / CSV:** Cho phép tải xuống lịch đặt phòng, lịch sử sử dụng và báo cáo thống kê để phục vụ công tác hành chính, tổng hợp cuối tháng/kỳ.
3. **Gửi Email / Telegram nhắc lịch:** Tự động nhắc trước giờ nhận phòng và thông báo ngay khi đơn được duyệt/hủy, giảm tỷ lệ quên lịch hoặc bỏ trống phòng.
4. **Đánh giá sao thiết bị:** Thu thập phản hồi 1–5 sao và báo hỏng từ người dùng sau mỗi ca sử dụng, giúp bộ phận kỹ thuật bảo trì kịp thời.

---

## 2. Phân tích số lượng chức năng cần làm

Do **Nhóm Tiện ích** cần vận hành trên nền tảng đặt phòng cơ bản, bảng phân tích dưới đây tách rõ **13 chức năng trọng tâm của Nhóm Tiện ích** và **12 chức năng nền tảng (Nhóm Cơ bản)** đi kèm (tổng cộng **25 chức năng** cho một hệ thống hoàn chỉnh).

### A. Nhóm Tiện ích — 4 Yêu cầu đầu vào (**13 chức năng chi tiết**)

| Nhóm yêu cầu | STT | Chức năng cần làm | Mô tả ngắn gọn |
| :--- | :---: | :--- | :--- |
| **1. Lọc phòng theo máy chiếu** *(3 chức năng)* | 1 | Quản lý danh mục thiết bị phòng | Admin thêm/sửa/cập nhật trạng thái thiết bị (có máy chiếu, model, tình trạng: *Tốt / Bảo trì / Hỏng*). |
| | 2 | Bộ lọc phòng đa tiêu chí | Người dùng lọc phòng theo có máy chiếu, trạng thái thiết bị hoạt động tốt, sức chứa, tòa nhà. |
| | 3 | Hiển thị nhãn trạng thái thiết bị | Gắn badge trực quan trên từng phòng (VD: *Có máy chiếu • Hoạt động tốt*). |
| **2. Xuất Excel / CSV** *(3 chức năng)* | 4 | Xuất lịch đặt phòng theo bộ lọc | Xuất danh sách lịch phòng theo tuần/tháng/tòa nhà ra file `.xlsx` hoặc `.csv` (hỗ trợ tiếng Việt UTF-8). |
| | 5 | Xuất lịch sử đặt phòng cá nhân | Người dùng tải về lịch sử các phòng mình đã đặt/đã duyệt. |
| | 6 | Xuất báo cáo thống kê sử dụng | Admin xuất báo cáo tần suất sử dụng phòng, tỷ lệ hủy/duyệt theo kỳ. |
| **3. Gửi Email / Telegram nhắc lịch** *(4 chức năng)* | 7 | Liên kết tài khoản Telegram | Người dùng nhập/liên kết Telegram Chat ID trong hồ sơ cá nhân và bật/tắt kênh nhận tin. |
| | 8 | Cấu hình thời gian nhắc trước | Cho phép chọn mốc nhắc lịch (trước 15 phút, 30 phút, 1 giờ hoặc 1 ngày). |
| | 9 | Cronjob quét & gửi nhắc lịch tự động | Tác vụ chạy ngầm định kỳ quét các lịch sắp diễn ra, gửi Email/Telegram và đánh dấu đã nhắc (`is_reminded`) để chống gửi trùng. |
| | 10 | Thông báo trạng thái duyệt đơn | Gửi Email/Telegram tức thời khi Admin duyệt hoặc từ chối đơn đặt phòng. |
| **4. Đánh giá sao thiết bị** *(3 chức năng)* | 11 | Gửi đánh giá sao & báo hỏng | Sau ca sử dụng, người dùng chấm 1–5 sao cho máy chiếu/thiết bị, viết nhận xét và tích chọn *Báo hỏng* nếu có sự cố. |
| | 12 | Tính điểm đánh giá trung bình | Hệ thống tự động tính và hiển thị điểm sao trung bình của từng phòng/thiết bị. |
| | 13 | Trang quản lý phản hồi & bảo trì | Admin xem danh sách đánh giá thấp/báo hỏng để chuyển trạng thái thiết bị sang *Bảo trì*. |

### B. Nhóm Cơ bản đi kèm — Nền tảng vận hành (**12 chức năng**)
Để 4 tiện ích trên hoạt động thực tế, hệ thống cần có sẵn lớp nền tảng gồm:
1. Đăng nhập & xác thực email `@tlu.edu.vn` (Google OAuth / SSO).
2. Phân quyền tài khoản (`Sinh viên/Giảng viên` và `Admin`).
3. Quản lý thông tin hồ sơ cá nhân.
4. Quản lý danh sách phòng (Admin CRUD phòng).
5. Xem lịch phòng dạng tuần (Calendar View).
6. Xem chi tiết thông tin phòng & lịch trống.
7. Tạo đơn đặt phòng mới.
8. Thuật toán kiểm tra trùng lịch (chống đặt đè khung giờ & phòng).
9. Hủy đơn đặt phòng của cá nhân.
10. Xem danh sách đơn chờ duyệt (Admin).
11. Duyệt / Từ chối đơn đặt phòng kèm lý do (Admin).
12. Xem lịch sử đặt phòng cá nhân & toàn hệ thống.

> **Tổng kết quy mô:**
> - Chỉ tính **Nhóm Tiện ích**: **13 chức năng**.
> - Tính **toàn bộ hệ thống (Cơ bản + Tiện ích)**: **25 chức năng**.

---

## 3. Dự kiến thời gian & Kế hoạch thực hiện (6 tuần)

| Giai đoạn | Thời gian | Nội dung chính |
| :--- | :---: | :--- |
| **Tuần 1: Phân tích & Thiết kế** | 1 tuần | Chốt yêu cầu, thiết kế ERD (User, Phòng, Thiết bị, Đặt phòng, Đánh giá, Thông báo), thiết kế giao diện UI/UX. |
| **Tuần 2 – 3: Xây dựng Nhóm Cơ bản** | 2 tuần | Đăng nhập `@tlu.edu.vn`, quản lý phòng, lịch tuần, logic đặt/hủy chống trùng, trang Admin duyệt đơn. |
| **Tuần 4 – 5: Phát triển Nhóm Tiện ích** | 2 tuần | Bộ lọc máy chiếu, xuất Excel/CSV, tích hợp Telegram Bot + Email SMTP (Cronjob nhắc lịch), đánh giá sao thiết bị. |
| **Tuần 6: Kiểm thử & Triển khai** | 1 tuần | Kiểm thử ca biên (chống trùng lịch, chống gửi trùng thông báo, phân quyền xuất file), sửa lỗi và deploy. |

---

## 4. Dự toán chi phí dự án

Chi phí được ước tính theo **2 kịch bản** phổ biến:

### Kịch bản 1: Nhóm sinh viên tự phát triển / Đồ án môn học
*(Nhân lực tự làm = 0 VNĐ, chỉ tính chi phí hạ tầng & dịch vụ bên thứ 3)*

| Hạng mục | Phương án sử dụng | Chi phí dự kiến |
| :--- | :--- | :---: |
| **Telegram Bot API** | BotFather chính thức của Telegram | **0 VNĐ** |
| **Gửi Email nhắc lịch** | Gmail SMTP hoặc gói Free của Resend / Brevo | **0 VNĐ** |
| **Thư viện xuất Excel/CSV** | Mã nguồn mở (`exceljs`, `xlsx`, `openpyxl`...) | **0 VNĐ** |
| **Hosting & Database** | Gói miễn phí (Vercel, Render, Supabase/Neon) cho môi trường demo | **0 VNĐ** |
| **VPS chạy thực tế (tùy chọn)** | VPS cơ bản nếu triển khai nội bộ ổn định 24/7 | **100.000 – 200.000 VNĐ/tháng** |
| **Tên miền (tùy chọn)** | Tên miền `.vn` / `.com` (hoặc dùng subdomain miễn phí) | **250.000 – 350.000 VNĐ/năm** |
| **Tổng chi phí ban đầu** | | **0 – 550.000 VNĐ** |

### Kịch bản 2: Thuê phát triển bên ngoài (Outsourcing / Giá thị trường tham khảo)
*(Tính theo khối lượng ~160 – 220 giờ công cho trọn bộ, hoặc ~60 – 90 giờ công nếu chỉ làm thêm Nhóm Tiện ích)*

| Phạm vi công việc | Thời gian ước tính | Chi phí dự kiến |
| :--- | :---: | :---: |
| **Chỉ làm 4 module Nhóm Tiện ích** *(13 chức năng, trên nền đã có sẵn)* | 2 – 3 tuần | **8.000.000 – 15.000.000 VNĐ** |
| **Làm trọn bộ Nhóm Cơ bản + Nhóm Tiện ích** *(25 chức năng)* | 5 – 7 tuần | **20.000.000 – 35.000.000 VNĐ** |

---

## 5. Rủi ro & Lưu ý triển khai
- **Tránh spam/trùng thông báo:** Cần lưu cờ trạng thái đã nhắc (`is_reminded`) trong cơ sở dữ liệu cho mỗi đơn đặt phòng để Cronjob không gửi lặp lại.
- **Đồng bộ trạng thái thiết bị:** Khi người dùng đánh giá 1–2 sao kèm *Báo hỏng*, hệ thống cần cảnh báo Admin cập nhật trạng thái máy chiếu sang *Bảo trì* để bộ lọc không hiển thị nhầm phòng đang hỏng.
- **Bảo mật dữ liệu xuất:** Kiểm soát phân quyền chặt chẽ khi xuất Excel/CSV (người dùng thường chỉ xuất được lịch của mình hoặc lịch trống công khai; chỉ Admin được xuất toàn bộ dữ liệu).
