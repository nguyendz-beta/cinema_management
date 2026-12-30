# Cinema Management — Quản lý rạp chiếu phim

Ứng dụng web đặt vé và quản lý rạp chiếu phim, có AI gợi ý phim và dự báo doanh thu.

## Chức năng

- **Khách hàng:** xem phim và lịch chiếu, chọn ghế, dùng mã giảm giá, đặt và hủy vé, vé QR, phim yêu thích, đánh giá.
- **Quản trị:** phim, suất chiếu, phòng và giá vé, mã giảm giá, tài khoản, doanh thu.
- **AI (Google Gemini):** gợi ý phim, hỗ trợ xếp lịch, dự báo doanh thu.

Thanh toán MoMo, ZaloPay, VNPay và thẻ chỉ là **mô phỏng**.

## Công nghệ

React, TypeScript, Vite, Tailwind CSS · Node.js, Express, TypeScript, JWT · MySQL

## Yêu cầu

- Node.js 22 hoặc 24 LTS
- MySQL Server 9.7 LTS
- Gemini API key

## Cài đặt trên Windows

Chạy các lệnh bằng **Command Prompt**, tại thư mục gốc của dự án.

### 1. Tạo database

```
"C:\Program Files\MySQL\MySQL Server 9.7\bin\mysql.exe" -u root -p --default-character-set=utf8mb4 < cinema_management.sql
```

Phải có `--default-character-set=utf8mb4`, nếu không tiếng Việt sẽ bị lỗi ký tự.

### 2. Cấu hình Backend

```
copy Backend\.env.example Backend\.env
```

Chỉ chạy lệnh trên khi chưa có `.env`. Sau đó điền ít nhất `DB_PASSWORD`, `GEMINI_API_KEY` và `JWT_SECRET` (chuỗi dài, ngẫu nhiên).

### 3. Chạy Backend

```
cd Backend
npm ci
npm run dev
```

### 4. Chạy Frontend (cửa sổ thứ hai)

```
cd Frontend
npm ci
npm run dev
```

Mở http://localhost:5173. Backend chạy ở cổng 3001. Nếu đổi địa chỉ Backend, đặt biến `VITE_API_URL` trong `Frontend\.env`.

## Tài khoản mẫu (chỉ dùng khi demo)

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Admin | thuha@cinemamanagement.vn | password123 |
| Khách hàng | minhanh.nguyen@email.com | password123 |

## Quy tắc nghiệp vụ

- Giá vé và tiền giảm do máy chủ tính.
- Không đặt hoặc hủy vé của suất đã bắt đầu.
- Hủy vé hoàn lại điểm và lượt voucher. Hủy suất chiếu hoàn các vé đã bán.
- Doanh thu tính theo ngày đặt vé.

## Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| `Access denied for user` | Kiểm tra `DB_USER`, `DB_PASSWORD` |
| `ECONNREFUSED ...3306` | Bật service `MySQL97` |
| `Thiếu JWT_SECRET` | Thêm `JWT_SECRET` vào `Backend\.env` |
| Tiếng Việt thành ký tự lạ | Xóa database rồi import lại theo bước 1 |
| Mã giảm giá mẫu hết hạn | Sau 31/12/2026, chạy `UPDATE vouchers SET valid_to='2027-12-31';` |

## Hạn chế hiện tại

- Chưa có test tự động, còn một số cảnh báo lint.
- Chưa tạo được suất chiếu kéo qua nửa đêm.
- Tạo suất chiếu dùng giá mặc định, chưa lấy theo bảng giá.
- Xem lịch chiếu có thể tự tạo suất mẫu.

## Lịch sử cập nhật

**12/2026**
- Sửa lỗi đăng nhập, phân quyền, đặt vé, hủy vé và suất chiếu.
- Nâng cấp thư viện có lỗ hổng.
- Đổi phông sang Inter (hỗ trợ tiếng Việt), làm dịu màu giao diện.