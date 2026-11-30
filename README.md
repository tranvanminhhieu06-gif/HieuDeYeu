# HieuDeYeu

Landing page cộng đồng **Hiểu để yêu** – viết lại bằng HTML/CSS/JS thuần (không cần build).

## Cấu trúc
- `index.html` – nội dung trang
- `style.css` – giao diện (responsive desktop/mobile)
- `script.js` – đếm ngược, form đăng ký, thư viện ảnh; khối `CONFIG` ở đầu file để đổi chương trình, ngày giờ, địa điểm, hạn đăng ký, hotline, email, chuyển khoản

## Chạy thử trên máy
```bash
python -m http.server 5500
```
Mở http://localhost:5500

## Việc cần làm trước khi chạy thật
- Điền `CONFIG.formEndpoint` (Google Apps Script / Formspree…) để nhận dữ liệu đăng ký – hiện form chỉ lưu tạm trong trình duyệt.
- Điền `CONFIG.hotline`, `CONFIG.email`.
- Cập nhật `deadline` cho chương trình mới.
