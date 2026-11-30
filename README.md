# Quản lí nhân viên và quản lí kho

Dự án hệ thống Web **Quản lí nhân viên và quản lí kho** (định hướng **Nhóm Cơ bản + Nhóm Tiện ích**).

## 1. Nhóm Cơ bản (8 chức năng cốt lõi)

### Hệ thống
1. **Đăng nhập & Phân quyền (Nhân viên / Quản lí)**: Phân tách quyền hạn giữa nhân viên (chấm công, gửi đơn, xem dữ liệu cá nhân) và quản lí (quản lí nhân sự, duyệt đơn, quản lí kho).

### Quản lí nhân viên
2. **Quản lí hồ sơ nhân viên**: Thêm, sửa, xem danh sách và khóa tài khoản nhân viên.
3. **Chấm công (Check-in / Check-out)**: Ghi nhận giờ vào/ra hằng ngày và xem lại lịch sử chấm công cá nhân.
4. **Tạo & gửi đơn từ xử lí lỗi chấm công**: Nhân viên gửi đơn giải trình/điều chỉnh khi có sai sót (quên chấm công, đi muộn, về sớm, nghỉ phép...) kèm ngày và lí do.
5. **Kiểm tra & duyệt đơn từ (Quản lí)**: Quản lí xem danh sách đơn chờ xử lí, đối chiếu với lịch sử chấm công và phê duyệt hoặc từ chối.

### Quản lí kho
6. **Quản lí sản phẩm & Xem tồn kho**: Thêm, sửa thông tin hàng hóa (mã hàng, tên hàng, đơn vị tính) và theo dõi số lượng tồn hiện tại.
7. **Nhập kho**: Tạo phiếu nhập hàng và tự động cộng vào số lượng tồn kho.
8. **Xuất kho**: Tạo phiếu xuất hàng, kiểm tra đủ tồn kho và tự động trừ số lượng tồn kho.

## 2. Nhóm Tiện ích (Mở rộng tối ưu vận hành)

1. **Lọc & Tra cứu đa điều kiện**:
   - Lọc bảng chấm công theo tháng, trạng thái (*đủ công / đi muộn / thiếu check-out*).
   - Lọc đơn từ theo trạng thái (*chờ duyệt / đã duyệt / từ chối*) và loại lỗi.
   - Lọc sản phẩm theo danh mục và tình trạng tồn kho (*còn hàng / sắp hết / hết hàng*).
2. **Xuất báo cáo Excel / CSV**:
   - Xuất **Bảng tổng hợp chấm công tháng** (tự động tính công hợp lệ sau khi gộp đơn từ đã duyệt).
   - Xuất **Báo cáo Nhập – Xuất – Tồn kho** theo khoảng thời gian.
3. **Thông báo & Nhắc nhở tự động (Email / Telegram)**:
   - Nhắc nhân viên khi quên check-out hoặc thiếu công trong ngày.
   - Thông báo ngay cho Quản lí khi có đơn từ mới và báo lại Nhân viên khi đơn được **Duyệt / Từ chối**.
   - Cảnh báo Quản lí khi sản phẩm chạm **ngưỡng tồn kho tối thiểu** (`min_stock`).
4. **Đánh giá chất lượng & Nhật ký thao tác**:
   - Cho phép chấm điểm/ghi chú tình trạng hàng hóa hoặc nhà cung cấp khi **Nhập kho**.
   - Lưu lịch sử thao tác quan trọng (duyệt đơn, nhập/xuất kho) để đảm bảo minh bạch dữ liệu.

## Công nghệ dự kiến
- **Backend / Framework**: PHP / Laravel
- **Tiện ích hỗ trợ**: Eloquent Query Scopes (lọc dữ liệu), Laravel Notifications & Task Scheduler (nhắc nhở Email/Telegram), gói xuất Excel/CSV (`maatwebsite/excel` hoặc `openspout`).
