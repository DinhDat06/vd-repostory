# Quản lí nhân viên và quản lí kho

Dự án hệ thống **Quản lí nhân viên và quản lí kho**.

## Phạm vi chức năng chính

### 1. Quản lí nhân viên
- Quản lí thông tin nhân viên, phân quyền (nhân viên, quản lí).
- **Chấm công**: Nhân viên thực hiện chấm công (vào/ra, theo ca/ngày).
- **Đơn từ xử lí lỗi chấm công**: Khi có lỗi hoặc sai sót phát sinh (quên chấm công, đi muộn, về sớm, nghỉ phép, sai giờ công...), nhân viên có thể tạo đơn từ giải trình / yêu cầu điều chỉnh.
- **Quản lí kiểm tra & duyệt đơn từ**: Quản lí xem danh sách đơn từ, kiểm tra thông tin và phê duyệt hoặc từ chối đơn từ của nhân viên.

### 2. Quản lí kho
- Quản lí danh mục hàng hóa / sản phẩm, tồn kho, nhập kho và xuất kho.

## Chức năng tối thiểu cần có (8 chức năng cốt lõi)

### Nhóm Hệ thống
1. **Đăng nhập & Phân quyền (Nhân viên / Quản lí)**: Phân tách quyền hạn giữa nhân viên (chấm công, gửi đơn, xem dữ liệu cá nhân) và quản lí (quản lí nhân sự, duyệt đơn, quản lí kho).

### Nhóm Quản lí nhân viên
2. **Quản lí hồ sơ nhân viên**: Thêm, sửa, xem danh sách và khóa tài khoản nhân viên.
3. **Chấm công (Check-in / Check-out)**: Ghi nhận giờ vào/ra hằng ngày và xem lại lịch sử chấm công cá nhân.
4. **Tạo & gửi đơn từ xử lí lỗi chấm công**: Nhân viên gửi đơn giải trình/điều chỉnh khi có sai sót (quên chấm công, đi muộn, về sớm, nghỉ phép...) kèm ngày và lí do.
5. **Kiểm tra & duyệt đơn từ (Quản lí)**: Quản lí xem danh sách đơn chờ xử lí, đối chiếu với lịch sử chấm công và phê duyệt hoặc từ chối.

### Nhóm Quản lí kho
6. **Quản lí sản phẩm & Xem tồn kho**: Thêm, sửa thông tin hàng hóa (mã hàng, tên hàng, đơn vị tính) và theo dõi số lượng tồn hiện tại.
7. **Nhập kho**: Tạo phiếu nhập hàng và tự động cộng vào số lượng tồn kho.
8. **Xuất kho**: Tạo phiếu xuất hàng, kiểm tra đủ tồn kho và tự động trừ số lượng tồn kho.

## Công nghệ dự kiến
- **Backend / Framework**: PHP / Laravel
