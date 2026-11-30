# HieuDeYeu

Landing page cộng đồng **Hiểu để yêu** – HTML/CSS/JS thuần, không cần build, kèm trang quản trị nội dung.

## Cấu trúc
| File | Vai trò |
|---|---|
| `index.html` | Khung trang |
| `content.json` | **Toàn bộ nội dung** (chữ, ảnh, giá, ngày giờ, form, chuyển khoản…) |
| `script.js` | Đọc `content.json` và vẽ trang; đếm ngược, form, thư viện ảnh |
| `style.css` | Giao diện (responsive) |
| `admin/` | Trang quản trị: sửa `content.json` bằng form, xem trước trực tiếp, lưu lên GitHub |
| `assets/uploads/` | Ảnh/video tải lên từ trang quản trị (tự tạo khi cần) |

## Trang quản trị (`/admin/`)
- Sửa mọi phần của trang: bật/tắt từng phần, thêm/xoá/sắp xếp mục, đổi ảnh, video, giá, hạn đăng ký, thông tin chuyển khoản…
- Khung **Xem trước** bên phải cập nhật ngay khi gõ (có chế độ điện thoại).
- **Lưu & đăng lên**: tạo 1 commit trên GitHub gồm `content.json` và ảnh mới. Nếu website chạy bằng GitHub Pages, trang sẽ cập nhật sau 1–2 phút.
- Bản nháp được tự lưu trong trình duyệt nếu lỡ đóng tab.
- Phím tắt: `Ctrl + S` để lưu.

### Kết nối GitHub (làm 1 lần)
1. Tạo token tại https://github.com/settings/personal-access-tokens/new
   - *Repository access*: Only select repositories → `HieuDeYeu`
   - *Permissions → Contents*: **Read and write**
2. Vào `/admin/` → nút **GitHub** → dán token → **Kết nối & tải nội dung**.

Không có token vẫn sửa được và dùng **Thêm → Tải file content.json** để lấy file về thay thủ công.

> Trang `/admin/` ai cũng mở được, nhưng chỉ người có token mới lưu được. Không chia sẻ token.

## Chạy thử trên máy
```bash
python -m http.server 5500
```
Mở http://localhost:5500 (trang chính) và http://localhost:5500/admin/ (quản trị).
Trang cần chạy qua máy chủ web – mở trực tiếp file `index.html` sẽ không đọc được `content.json`.

Sau khi lưu từ admin, chạy `git pull` để lấy thay đổi về máy.

## Việc cần làm trước khi chạy thật
- Điền **Form đăng ký → Địa chỉ nhận dữ liệu đăng ký** (Google Apps Script / Formspree…). Hiện đăng ký chỉ lưu tạm trong trình duyệt người điền.
- Điền **Liên hệ → Hotline, Email**.
- Cập nhật **Thời gian & địa điểm → Hạn chót đăng ký** cho chương trình mới.
