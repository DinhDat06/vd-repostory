# Phân tích phạm vi đề tài và phân loại hạng mục theo phương pháp MoSCoW

> **Đề tài:** Ứng dụng trí tuệ nhân tạo xây dựng hệ thống tự động phát hiện URL và website lừa đảo (Phishing)

---

## 1. Chọn đề tài và xác định phạm vi đề tài (Checklist 01)

### 1.1. Thông tin chung
- **Tên đề tài:** Ứng dụng trí tuệ nhân tạo xây dựng hệ thống tự động phát hiện URL và website lừa đảo (Phishing Detection System).
- **Mục tiêu:** Xây dựng hệ thống có khả năng tiếp nhận một URL hoặc trang web bất kỳ, trích xuất đặc trưng kỹ thuật và ngữ nghĩa, sau đó sử dụng mô hình Trí tuệ nhân tạo (Machine Learning / Deep Learning) để phân loại tự động xem URL/website đó là **An toàn (Legitimate)** hay **Lừa đảo (Phishing)** theo thời gian thực, giúp người dùng phòng tránh rủi ro mất tài khoản và dữ liệu cá nhân.
- **Đối tượng sử dụng:**
  - **Người dùng cuối (End-user):** Cá nhân muốn kiểm tra độ an toàn của đường link trước khi truy cập hoặc đăng nhập.
  - **Quản trị viên hệ thống (Admin):** Theo dõi lịch sử quét, cập nhật tập dữ liệu mẫu, quản lý hiệu năng mô hình AI và danh sách đen/trắng (Blacklist/Whitelist).

### 1.2. Phạm vi dự án (Project Scope)

| Loại phạm vi | Nội dung chi tiết |
| :--- | :--- |
| **Trong phạm vi (In-Scope)** | - Thu thập, làm sạch và chuẩn hóa bộ dữ liệu URL/website sạch và lừa đảo.<br>- Trích xuất đặc trưng từ URL (độ dài, ký tự đặc biệt, subdomain, IP trong URL, độ tuổi tên miền, chứng chỉ SSL/TLS...) và nội dung HTML cơ bản (form đăng nhập, liên kết ngoài, favicon...).<br>- Huấn luyện, đánh giá và lựa chọn mô hình AI (VD: Random Forest, XGBoost, LightGBM hoặc mạng nơ-ron cho chuỗi URL).<br>- Xây dựng Backend API phục vụ dự đoán theo thời gian thực.<br>- Xây dựng giao diện Web (Web App) cho phép người dùng nhập URL, xem kết quả phân loại, điểm tin cậy (confidence score) và các dấu hiệu cảnh báo.<br>- Lưu trữ lịch sử tra cứu và thống kê cơ bản cho quản trị viên. |
| **Ngoài phạm vi (Out-of-Scope)** | - Không phát hiện lừa đảo qua tin nhắn SMS (Smishing), cuộc gọi thoại (Vishing) hoặc tệp thực thi/phần mềm độc hại trên hệ điều hành.<br>- Không thực hiện chức năng tự động báo cáo gỡ bỏ (takedown) tên miền lừa đảo tới nhà cung cấp dịch vụ.<br>- Không tích hợp sâu vào hạ tầng tường lửa doanh nghiệp (Enterprise Firewall / SIEM / SOC) trong giai đoạn này.<br>- Không phát triển ứng dụng di động gốc (Native iOS/Android App). |

---

## 2. Liệt kê các hạng mục công việc & yêu cầu liên quan (Checklist 02)

Dưới đây là danh sách **20 hạng mục công việc / yêu cầu** chính của dự án, được chia theo 5 nhóm nghiệp vụ và kỹ thuật:

### Nhóm A: Dữ liệu & Mô hình Trí tuệ nhân tạo (AI/ML)
- **REQ-01:** Thu thập và làm sạch bộ dữ liệu URL/website (bao gồm nhãn Phishing và Legitimate từ các nguồn công khai như PhishTank, OpenPhish, Tranco/Alexa...).
- **REQ-02:** Trích xuất đặc trưng URL (Lexical features: độ dài URL, số lượng dấu chấm, ký tự `@`, `-`, dùng IP trực tiếp, từ khóa nhạy cảm...).
- **REQ-03:** Trích xuất đặc trưng tên miền & chứng chỉ (WHOIS: tuổi tên miền, trạng thái SSL/TLS, chuyển hướng redirect).
- **REQ-04:** Trích xuất đặc trưng nội dung trang web (HTML/DOM: kiểm tra thẻ `<form>`, `<iframe>`, tỷ lệ liên kết trỏ ra ngoài).
- **REQ-05:** Huấn luyện, so sánh và tối ưu mô hình AI (Random Forest, XGBoost, LightGBM hoặc Deep Learning) đạt độ chính xác mục tiêu.
- **REQ-06:** Cung cấp khả năng giải thích kết quả dự đoán (Explainable AI — chỉ ra lý do/đặc trưng nào khiến URL bị đánh giá rủi ro).
- **REQ-07:** Cơ chế tự động tái huấn luyện mô hình định kỳ (Auto-retraining pipeline) khi có dữ liệu mới.

### Nhóm B: Backend & Hệ thống xử lý
- **REQ-08:** Xây dựng REST API nhận URL đầu vào, gọi bộ trích xuất đặc trưng và trả về kết quả phân loại (`Safe` / `Phishing` + xác suất).
- **REQ-09:** Tích hợp cơ chế Cache & Blacklist/Whitelist để trả kết quả tức thì cho các URL phổ biến hoặc đã quét gần đây.
- **REQ-10:** Lưu trữ lịch sử kiểm tra URL vào cơ sở dữ liệu.
- **REQ-11:** API kiểm tra hàng loạt URL (Batch scanning) qua file CSV/TXT.

### Nhóm C: Giao diện người dùng & Tiện ích mở rộng
- **REQ-12:** Giao diện Web App cho phép người dùng dán URL, nhấn kiểm tra và xem kết quả trực quan (mức độ rủi ro, thông tin tên miền).
- **REQ-13:** Trang lịch sử tra cứu và cho phép người dùng gửi phản hồi báo sai (Report False Positive / False Negative).
- **REQ-14:** Tiện ích mở rộng trình duyệt (Chrome/Edge Extension) tự động cảnh báo khi người dùng truy cập trang nghi ngờ lừa đảo.
- **REQ-15:** Bot Telegram / Chatbot hỗ trợ gửi link để kiểm tra nhanh trên điện thoại.

### Nhóm D: Quản trị, Mở rộng & Tích hợp ngoài
- **REQ-16:** Trang Dashboard cho Admin xem thống kê số lượt quét, tỷ lệ phát hiện và quản lý danh sách phản hồi từ người dùng.
- **REQ-17:** Tích hợp API từ bên thứ ba để đối chiếu chéo (VD: VirusTotal, Google Safe Browsing).
- **REQ-18:** Chụp ảnh màn hình trang web an toàn (Headless Browser Sandbox) và so sánh tương đồng giao diện (Visual Similarity) với thương hiệu lớn.
- **REQ-19:** Hỗ trợ ứng dụng di động gốc (iOS / Android) và tích hợp vào Firewall/SIEM doanh nghiệp.
- **REQ-20:** Tự động gửi yêu cầu gỡ bỏ (Takedown) tên miền lừa đảo tới nhà đăng ký tên miền.

---

## 3. Phân loại các hạng mục theo phương pháp MoSCoW (Checklist 03)

Phương pháp **MoSCoW** phân chia các yêu cầu thành 4 mức độ ưu tiên:
- **M — Must have:** Yêu cầu bắt buộc phải có; nếu thiếu, hệ thống không thể hoạt động hoặc không giải quyết được bài toán cốt lõi.
- **S — Should have:** Yêu cầu quan trọng, mang lại giá trị cao cho độ chính xác và trải nghiệm, nhưng có thể lùi lại nếu tiến độ gấp.
- **C — Could have:** Yêu cầu bổ sung ("có thì tốt"), giúp nâng cao tiện ích nếu còn thời gian và nguồn lực.
- **W — Won't have:** Yêu cầu nằm ngoài phạm vi giai đoạn hiện tại, không thực hiện để tránh phình to phạm vi (scope creep).

### 3.1. Bảng phân loại chi tiết

| Nhóm MoSCoW | Mã | Hạng mục công việc / Yêu cầu | Lý do phân loại |
| :--- | :---: | :--- | :--- |
| **Must have (M)** | `REQ-01` | Thu thập và làm sạch bộ dữ liệu URL/website | Không có dữ liệu sạch thì không thể huấn luyện mô hình AI. |
| | `REQ-02` | Trích xuất đặc trưng URL (Lexical features) | Đầu vào cốt lõi, xử lý nhanh và ít phụ thuộc kết nối mạng tới trang đích. |
| | `REQ-05` | Huấn luyện, so sánh và tối ưu mô hình AI | Thành phần trung tâm của đề tài ứng dụng AI phát hiện phishing. |
| | `REQ-08` | Xây dựng REST API phân loại URL thời gian thực | Cầu nối bắt buộc giữa mô hình AI và giao diện người dùng. |
| | `REQ-10` | Lưu trữ lịch sử kiểm tra URL vào cơ sở dữ liệu | Cần thiết để theo dõi kết quả vận hành và phục vụ kiểm thử/đối soát. |
| | `REQ-12` | Giao diện Web App nhập URL và hiển thị kết quả | Kênh tương tác tối thiểu để người dùng sử dụng và demo hệ thống. |
| **Should have (S)** | `REQ-03` | Trích xuất đặc trưng tên miền & SSL/TLS (WHOIS) | Tăng độ chính xác đáng kể (website lừa đảo thường mới tạo), nhưng cần xử lý timeout khi truy vấn ngoài. |
| | `REQ-04` | Trích xuất đặc trưng nội dung HTML/DOM | Giúp phát hiện các trang giả mạo giao diện đăng nhập tinh vi, bổ sung cho phân tích URL thuần túy. |
| | `REQ-06` | Giải thích kết quả dự đoán (Explainable AI) | Giúp người dùng hiểu *vì sao* link nguy hiểm thay vì chỉ nhận nhãn Đúng/Sai. |
| | `REQ-09` | Cơ chế Cache & Blacklist/Whitelist | Giảm độ trễ phản hồi và tải cho mô hình AI khi nhiều người quét cùng một URL. |
| | `REQ-13` | Lịch sử tra cứu & báo cáo kết quả sai | Thu thập phản hồi thực tế để cải thiện mô hình về sau. |
| | `REQ-16` | Trang Dashboard thống kê cho Admin | Hỗ trợ quản trị viên giám sát hoạt động và xử lý phản hồi báo sai. |
| **Could have (C)** | `REQ-11` | API/Chức năng kiểm tra hàng loạt URL (CSV/TXT) | Hữu ích cho người dùng nâng cao nhưng không bắt buộc với người dùng phổ thông ở bản đầu. |
| | `REQ-14` | Tiện ích mở rộng trình duyệt (Browser Extension) | Nâng cao trải nghiệm bảo vệ tự động, phát triển nếu còn thời gian sau khi Web App ổn định. |
| | `REQ-15` | Bot Telegram kiểm tra link nhanh | Kênh tiện lợi bổ sung trên điện thoại, có thể làm thêm nếu dư nguồn lực. |
| | `REQ-17` | Tích hợp đối chiếu chéo API (VirusTotal / Safe Browsing) | Tăng độ tin cậy nhưng phụ thuộc hạn mức API (rate limit/chi phí) của bên thứ ba. |
| **Won't have (W)** | `REQ-07` | Pipeline tự động tái huấn luyện mô hình (Auto-retrain) | Phức tạp về MLOps, chưa cần thiết ở giai đoạn đồ án/MVP; Admin có thể cập nhật thủ công. |
| | `REQ-18` | Chụp ảnh màn hình & so sánh giao diện (Visual Similarity) | Tiêu tốn nhiều tài nguyên CPU/RAM (Headless Browser) và dễ vượt quá phạm vi thời gian dự án. |
| | `REQ-19` | Ứng dụng di động gốc & tích hợp Firewall/SIEM | Nằm ngoài phạm vi bài toán Web + AI cơ bản (Out-of-Scope). |
| | `REQ-20` | Tự động gửi yêu cầu gỡ bỏ (Takedown) tên miền | Liên quan đến quy trình pháp lý và bên thứ ba, không thuộc phạm vi kỹ thuật của hệ thống. |

---

## 4. Tổng kết phân bổ ưu tiên

| Nhóm MoSCoW | Số lượng hạng mục | Tỷ lệ | Định hướng triển khai |
| :--- | :---: | :---: | :--- |
| **Must have** | 6 | 30% | Hoàn thành 100% ở giai đoạn cốt lõi (MVP) để hệ thống chạy ổn định và demo được. |
| **Should have** | 6 | 30% | Ưu tiên thực hiện ngay sau khi hoàn thành nhóm Must have để nâng cao độ chính xác và UX. |
| **Could have** | 4 | 20% | Triển khai chọn lọc nếu còn dư thời gian/nguồn lực trước hạn nộp. |
| **Won't have** | 4 | 20% | Đưa vào định hướng phát triển tương lai (Future Work), không thực hiện trong giai đoạn này. |
| **Tổng cộng** | **20** | **100%** | |
