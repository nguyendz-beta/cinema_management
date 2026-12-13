# 🎬 Cinema Management — Hệ Thống Đặt Vé & Quản Lý Rạp Chiếu Phim Tích Hợp AI

> Nền tảng đặt vé xem phim trực tuyến và quản trị vận hành rạp chiếu phim toàn diện, tích hợp Google Gemini AI để tư vấn phim thông minh, xếp lịch chiếu tự động và phân tích dự báo doanh thu.

---

## ✨ Tính năng nổi bật

### 🎟️ Dành cho Khách hàng
- **Tra cứu & Đặt vé trực tuyến:** Lọc phim đang chiếu / sắp chiếu, xem lịch chiếu theo rạp & khung giờ, đặt vé theo thời gian thực.
- **Chọn ghế trực quan & Giữ ghế chống trùng:** Phân loại rõ **Ghế Thường**, **Ghế VIP**, **Ghế Sweetbox** và lối đi trống; khóa ghế tạm thời 5 phút theo từng phiên (`seat_locks`) chống đặt đè.
- **Thanh toán & Áp dụng Voucher nhanh:** Xem gợi ý mã ưu đãi đang khả dụng hoặc tự nhập mã giảm giá (tự động kiểm tra hạn dùng, đơn tối thiểu, giới hạn lượt dùng), xuất vé điện tử QR Code & PDF.
- **Đánh giá & Bình luận xác thực:** Chỉ khán giả đã thanh toán và hoàn tất xem phim mới được gửi đánh giá/nhận xét, kèm huy hiệu xác thực vé.
- **Trợ lý AI tư vấn phim:** Gợi ý phim theo tâm trạng, thể loại và sở thích cá nhân.

### 🛠️ Dành cho Quản trị & Quản lý rạp (Admin / Manager)
- **Tùy chỉnh sơ đồ ghế linh hoạt:** Trình chỉnh sửa sơ đồ ghế trực quan theo từng phòng (chọn công cụ tô từng ghế hoặc cả hàng: **Thường / VIP / Sweetbox / Bỏ trống**); hỗ trợ nhập nhanh hàng không cần dấu phẩy, tùy chỉnh số lượng ghế Sweetbox tự động căn giữa và đồng bộ real-time với trang đặt vé.
- **Quản lý Voucher (Mã giảm giá):** Tạo mới (giảm cố định VNĐ hoặc `%` kèm mức giảm tối đa), tạo mã ngẫu nhiên, chỉnh sửa, bật/tạm khóa nhanh, xóa và theo dõi lượt đã dùng.
- **Quản lý Phim, Suất chiếu & Tài khoản:** CRUD phim, tạo suất chiếu chống trùng khung giờ phòng, phân quyền tài khoản (`customer` / `manager` / `admin`), thống kê doanh thu theo phòng & phim.
- **AI Vận hành rạp:** Tự động gợi ý & xếp lịch chiếu tối ưu, cảnh báo suất chiếu rủi ro và dự báo doanh thu.

---

## 🛠️ Công nghệ sử dụng

| Tầng | Công nghệ |
|---|---|
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, shadcn/ui, React Router 7 |
| **Backend** | Node.js, Express 5, TypeScript (ESM), JWT, `bcryptjs` |
| **Database** | MySQL (`mysql2` — SQL thuần, transaction & connection pool) |
| **AI Integration** | Google GenAI SDK (`@google/genai`) |

---

## 📂 Cấu trúc dự án

```text
cinema_management/
├── Backend/                  # REST API, JWT Auth, nghiệp vụ đặt vé/ghế/voucher & AI Services
├── Frontend/                 # Ứng dụng React (Customer Portal + Admin Dashboard)
└── cinema_management.sql     # Lược đồ MySQL đầy đủ (13 bảng) + dữ liệu mẫu
```

---

## 🚀 Hướng dẫn cài đặt & Chạy dự án

### 1. Clone mã nguồn
```bash
git clone https://github.com/nguyendz-beta/cinema_management.git
cd cinema_management
```

### 2. Khởi tạo Cơ sở dữ liệu
Import file `cinema_management.sql` vào **MySQL** (tạo database `quanlyrapchieuphim` cùng 13 bảng và dữ liệu mẫu):
```bash
mysql -u root -p < cinema_management.sql
```

### 3. Cấu hình & Chạy Backend
```bash
cd Backend
npm install
```
Tạo file `.env` từ `.env.example` (điền thông tin MySQL `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET` và `GEMINI_API_KEY`), sau đó chạy:
```bash
npm run dev
```
Server API mặc định chạy tại `http://localhost:3001`.

### 4. Chạy Frontend
Mở terminal mới tại thư mục gốc:
```bash
cd Frontend
npm install
npm run dev
```
Truy cập ứng dụng tại `http://localhost:5173`.

---

## 🔑 Dữ liệu trải nghiệm nhanh (Demo)

| Vai trò | Email đăng nhập | Mật khẩu |
|---|---|---|
| **Admin** | `thuha@cinemamanagement.vn` | `password123` |
| **Khách hàng** | `minhanh.nguyen@email.com` | `password123` |

- **Mã Voucher mẫu:** `CMVIP` (giảm 30.000đ đơn từ 100k), `CM20` (giảm 20% tối đa 50.000đ), `WELCOME50` (giảm 50% tối đa 100.000đ đơn từ 150k).
