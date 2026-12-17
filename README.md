# Backend API - Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** cung cấp thông tin trung tâm đào tạo tin học và danh sách khóa học (sử dụng dữ liệu mảng đối tượng trong chương trình).

## 1. Cấu trúc thư mục

```text
├── package.json
├── render.yaml
├── postman_collection.json
├── README.md
└── src/
    ├── server.js              # Khởi chạy HTTP server (process.env.PORT || 3000)
    ├── app.js                 # Cấu hình Express, CORS, routes và xử lý lỗi
    ├── data/
    │   ├── centerData.js      # Dữ liệu thông tin trung tâm
    │   └── coursesData.js     # Mảng dữ liệu danh sách khóa học
    └── routes/
        ├── centerRoutes.js    # Route /api/center
        └── courseRoutes.js    # Route /api/courses, /api/courses/search, /api/courses/:id
```

## 2. Danh sách API

| Chức năng | Phương thức | Endpoint | Mô tả |
| --- | --- | --- | --- |
| Kiểm tra trạng thái Server | `GET` | `/health` | Trả về trạng thái hoạt động của máy chủ |
| Lấy thông tin trung tâm | `GET` | `/api/center` | Trả về tên, địa chỉ, số điện thoại và email trung tâm |
| Danh sách khóa học | `GET` | `/api/courses` | Trả về toàn bộ khóa học; hỗ trợ lọc `?status=true` (chỉ khóa đang mở) hoặc `?status=false` |
| Chi tiết khóa học | `GET` | `/api/courses/:id` | Trả về thông tin chi tiết khóa học theo `id`, trả về 404 nếu không tồn tại |
| Tìm kiếm khóa học | `GET` | `/api/courses/search?name=React` | Tìm kiếm theo tên khóa học không phân biệt chữ hoa/thường |

## 3. Chạy dự án ở máy cục bộ (Local)

```bash
npm install
npm start
```

Server mặc định chạy tại: `http://localhost:3000`

## 4. Kiểm thử bằng Postman

1. Mở **Postman** -> chọn **Import** -> chọn file `postman_collection.json` trong dự án.
2. Kiểm thử toàn bộ các request với biến `baseUrl = http://localhost:3000`.
3. Sau khi triển khai lên Render, đổi giá trị biến `baseUrl` trong Collection thành địa chỉ Render (ví dụ: `https://<ten-service>.onrender.com`) và chạy lại tất cả request.

## 5. Đưa mã nguồn lên GitHub

1. Tạo một repository mới (Public) trên GitHub, ví dụ `it-training-center-backend`.
2. Gắn remote và đẩy mã nguồn lên GitHub:

```bash
git branch -M main
git remote add origin https://github.com/<username>/<ten-repo>.git
git push -u origin main
```

## 6. Triển khai Backend lên Render

1. Đăng nhập [Render](https://render.com) -> chọn **New +** -> **Web Service** (hoặc **Blueprint** để dùng sẵn `render.yaml`).
2. Kết nối tới repository GitHub vừa tạo.
3. Cấu hình dịch vụ (nếu tạo Web Service thủ công):
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
   - **Health Check Path**: `/health`
4. Nhấn **Create Web Service** và chờ Render build & deploy xong.
5. Truy cập kiểm tra qua địa chỉ Internet do Render cung cấp:
   - `https://<ten-service>.onrender.com/health`
   - `https://<ten-service>.onrender.com/api/center`
   - `https://<ten-service>.onrender.com/api/courses`
   - `https://<ten-service>.onrender.com/api/courses?status=true`
   - `https://<ten-service>.onrender.com/api/courses/1`
   - `https://<ten-service>.onrender.com/api/courses/999`
   - `https://<ten-service>.onrender.com/api/courses/search?name=React`
