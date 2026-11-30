# Quản lí nhân viên và quản lí kho

Dự án hệ thống Web **Quản lí nhân viên và quản lí kho** 


---

# Kế hoạch Dự án: Hệ thống Đặt phòng (Nhóm Tiện ích & Cơ bản)

Dựa trên **Rổ 12 Ý Tưởng Ban Đầu**, **Nhóm Tiện ích** gồm 4 yêu cầu chính:
1. **Lọc phòng theo máy chiếu** (và thiết bị)
2. **Xuất Excel/CSV**
3. **Gửi Email/Telegram nhắc lịch**
4. **Đánh giá sao thiết bị**

> **Lưu ý về phạm vi:** Các tính năng ở *Nhóm Tiện ích* cần chạy trên nền tảng của **Nhóm Cơ bản** (Đăng nhập `@tlu.edu.vn`, xem lịch tuần, đặt/hủy chống trùng, Admin duyệt đơn). Kế hoạch dưới đây tách rõ phần riêng Nhóm Tiện ích và phần trọn bộ **Cơ bản + Tiện ích**.

---

## 1. Dự đoán số lượng chức năng

### A. Riêng Nhóm Tiện ích (4 ý tưởng → **13 chức năng chi tiết**)
1. **Lọc phòng theo máy chiếu / thiết bị (3 chức năng):**
   - Admin thêm/sửa/cập nhật danh sách thiết bị của từng phòng (máy chiếu, loa, điều hòa, sức chứa...).
   - Bộ lọc đa tiêu chí trên giao diện tìm/xem lịch phòng (lọc theo có máy chiếu, tình trạng thiết bị).
   - Hiển thị nhãn trạng thái thiết bị ngay trên thẻ phòng (VD: *Có máy chiếu - Hoạt động tốt*).
2. **Xuất Excel/CSV (3 chức năng):**
   - Xuất danh sách/lịch đặt phòng theo bộ lọc thời gian (tuần/tháng) ra file `.xlsx` hoặc `.csv`.
   - Xuất lịch sử đặt phòng cá nhân của người dùng.
   - Xuất báo cáo thống kê tần suất sử dụng phòng cho Admin.
3. **Gửi Email/Telegram nhắc lịch (4 chức năng):**
   - Trang hồ sơ cho phép người dùng liên kết tài khoản Telegram (qua Bot & Chat ID) và bật/tắt nhận thông báo.
   - Cấu hình mốc thời gian nhắc trước (VD: trước 30 phút hoặc trước 1 ngày).
   - Tác vụ chạy ngầm (Cronjob/Scheduler) tự động quét các lịch sắp diễn ra để gửi nhắc nhở (kèm cơ chế đánh dấu tránh gửi trùng).
   - Gửi thông báo tức thời qua Email/Telegram khi đơn đặt phòng được Admin duyệt hoặc từ chối.
4. **Đánh giá sao thiết bị (3 chức năng):**
   - Cho phép người dùng chấm điểm (1–5 sao) + viết nhận xét/báo hỏng thiết bị sau khi kết thúc ca sử dụng phòng.
   - Tính và hiển thị điểm đánh giá trung bình của phòng/thiết bị.
   - Trang Admin xem danh sách đánh giá, lọc các thiết bị bị đánh giá thấp để đánh dấu bảo trì.

### B. Tổng dự án (Nhóm Cơ bản + Nhóm Tiện ích → **~25 – 28 chức năng**)
Bao gồm thêm 4 ý tưởng Nhóm Cơ bản (Google/SSO login `@tlu.edu.vn`, phân quyền User/Admin, xem lịch phòng dạng tuần, đặt/hủy kèm thuật toán chống trùng khung giờ, trang Admin duyệt/từ chối đơn, quản lý phòng).

---

## 2. Kế hoạch triển khai dự án (Dự kiến 6 tuần)

| Giai đoạn | Thời gian | Nội dung công việc chính | Đầu ra (Deliverables) |
| :--- | :---: | :--- | :--- |
| **Giai đoạn 1: Phân tích & Thiết kế** | Tuần 1 | Chốt yêu cầu, thiết kế CSDL (ERD cho User, Phòng, Thiết bị, Đơn đặt, Đánh giá), thiết kế giao diện (Wireframe/UI), dựng khung dự án. | Tài liệu đặc tả, sơ đồ CSDL, mẫu giao diện. |
| **Giai đoạn 2: Xây dựng Nhóm Cơ bản** | Tuần 2 – 3 | Làm đăng nhập `@tlu.edu.vn`, CRUD phòng, giao diện lịch tuần, logic đặt/hủy chống trùng lịch, trang Admin duyệt đơn. | Bản chạy thử (MVP) đặt phòng cơ bản. |
| **Giai đoạn 3: Phát triển Nhóm Tiện ích** | Tuần 4 – 5 | • **Tuần 4:** Bộ lọc máy chiếu/thiết bị + Chức năng Xuất Excel/CSV.<br>• **Tuần 5:** Tích hợp Telegram Bot + Email SMTP (Cronjob nhắc lịch) + Đánh giá sao thiết bị. | Hoàn thiện toàn bộ 4 module Nhóm Tiện ích. |
| **Giai đoạn 4: Kiểm thử & Triển khai** | Tuần 6 | Test các ca biên (đặt trùng giờ, gửi trùng thông báo, phân quyền xuất file), sửa lỗi, deploy lên server/cloud và viết hướng dẫn sử dụng. | Hệ thống chạy thực tế (Production/Demo). |

---

## 3. Dự đoán Thời gian & Chi phí

### Thời gian (Effort)
- **Chỉ làm thêm Nhóm Tiện ích** (trên nền đã có): **2 – 3 tuần** (~60 – 90 giờ làm việc).
- **Trọn bộ Cơ bản + Tiện ích:** **5 – 7 tuần** (~160 – 220 giờ làm việc) đối với nhóm sinh viên làm bán thời gian, hoặc **3 – 4 tuần** nếu làm toàn thời gian.

### Chi phí (ước tính theo 2 hình thức)
1. **Tự phát triển / Đồ án sinh viên (chi phí hạ tầng vận hành):** **~0 – 500.000 VNĐ**
   - **Telegram Bot API:** Miễn phí.
   - **Thư viện xuất Excel/CSV** (`xlsx`, `exceljs`, `openpyxl`...): Miễn phí.
   - **Email nhắc lịch:** Miễn phí với Gmail SMTP hoặc gói Free của Resend/Brevo.
   - **Hosting & Database:** Gói Free (Vercel, Render, Supabase/Neon) = **0 VNĐ**, hoặc VPS cơ bản = **100.000 – 200.000 VNĐ/tháng**.
   - **Tên miền (nếu cần):** ~250.000 – 350.000 VNĐ/năm.
2. **Thuê phát triển bên ngoài (Outsourcing / Giá tham khảo):**
   - **Chỉ làm 4 tính năng Nhóm Tiện ích:** **8 – 15 triệu VNĐ**.
   - **Làm trọn gói Cơ bản + Tiện ích:** **20 – 35 triệu VNĐ**.

---

## 4. Lưu ý kỹ thuật quan trọng
- **Chống gửi trùng thông báo:** Thêm cột trạng thái nhắc lịch (VD: `is_reminded`) trong CSDL để Cronjob không gửi lặp lại cùng một tin nhắn/email.
- **Đồng bộ đánh giá và bộ lọc:** Khi thiết bị bị đánh giá thấp hoặc báo hỏng, cần cảnh báo cho Admin chuyển trạng thái thiết bị sang *Đang bảo trì* để người dùng không lọc nhầm phòng hỏng.
- **Phân quyền xuất dữ liệu:** Người dùng thường chỉ xuất được lịch của bản thân hoặc lịch trống công khai; Admin mới xuất được toàn bộ lịch sử đặt phòng của hệ thống.
