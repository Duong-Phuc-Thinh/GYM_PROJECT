# GYM Management System

Project hiện tại dùng React + Vite cho frontend và đã được bổ sung nền backend Node.js + Express theo Prompt 01. Frontend cũ đang nằm ở root `src/` để tránh phá vỡ giao diện đã làm trước đó; các thư mục chuẩn `components/`, `layouts/`, `pages/`, `routes/`, `services/`, `hooks/`, `utils/`, `constants/` đã được bổ sung trong `src/`.

## Tech stack

- Frontend: React + Vite
- Styling: Tailwind CSS
- Routing: React Router
- HTTP client: Axios
- Backend: Node.js + Express
- Database: MySQL
- Code: JavaScript

## Cấu trúc chính

```txt
PROJECT_GYM/
├─ src/
│  ├─ components/
│  ├─ constants/
│  ├─ hooks/
│  ├─ layouts/
│  ├─ lib/
│  ├─ pages/
│  ├─ routes/
│  ├─ services/
│  └─ utils/
├─ backend/
│  ├─ src/
│  │  ├─ config/
│  │  ├─ controllers/
│  │  ├─ middlewares/
│  │  ├─ routes/
│  │  ├─ services/
│  │  ├─ utils/
│  │  └─ validators/
│  ├─ .env.example
│  └─ package.json
├─ database/
│  ├─ migrations/
│  └─ seeds/
├─ .env.example
├─ package.json
└─ vite.config.js
```

## Cài đặt

```bash
npm.cmd install
npm.cmd install --prefix backend
```

## Environment

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Backend `backend/.env`:

```env
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=gym_management
DB_CONNECTION_LIMIT=10
```

## Chạy frontend

```bash
npm.cmd run dev
```

Hoặc:

```bash
npm.cmd run dev:frontend
```

Vite mặc định chạy ở:

```txt
http://localhost:5173
```

## Chạy backend

```bash
npm.cmd run dev:backend
```

Hoặc trong thư mục backend:

```bash
npm.cmd run dev
```

Backend mặc định chạy ở:

```txt
http://localhost:5000
```

## Health API

Endpoint:

```txt
GET /api/v1/health
```

Test bằng trình duyệt hoặc PowerShell:

```powershell
Invoke-RestMethod http://localhost:5000/api/v1/health
```

Response thành công:

```json
{
  "success": true,
  "message": "API đang hoạt động",
  "data": {
    "status": "ok",
    "service": "gym-management-api",
    "environment": "development",
    "uptime": 1.23,
    "timestamp": "2026-07-08T00:00:00.000Z"
  }
}
```

## Route frontend hiện có

- `/`: trang chủ
- `/login`: đăng nhập mock
- `/register`: đăng ký mock
- `/member`: dashboard hội viên
- `/member/nutrition`: dinh dưỡng & calo
- `/member/body-progress`: tiến độ cơ thể
- `/member/shop`: cửa hàng hội viên
- `/member/cart`: giỏ hàng
- `/member/checkout`: thanh toán
- `/member/order-success`: đặt hàng thành công
- `/admin`: dashboard admin
- `/admin/members`: danh sách hội viên
- `/admin/members/package-registration`: đăng ký/gia hạn gói tập
- `/admin/plans`: quản lý gói tập
- `/admin/trainers`: danh sách huấn luyện viên
- `/admin/trainers/new`: thêm hồ sơ PT
- `/admin/trainers/1`: chi tiết hồ sơ PT
- `/admin/trainers/1/edit`: sửa hồ sơ PT
- `/admin/classes`: lịch lớp học
- `/admin/workout-plans`: giáo án tập luyện
- `/admin/products`: quản lý sản phẩm
- `/admin/products/new`: thêm sản phẩm
- `/admin/products/WP-G-001/edit`: sửa sản phẩm
- `/admin/products/inventory-log`: nhật ký kho
- `/admin/orders`: quản lý đơn hàng
- `/admin/reports`: báo cáo & phân tích
- route không tồn tại: Not Found page

## Phạm vi Prompt 01

Đã làm nền project, chưa triển khai Authentication, RBAC, Member CRUD, Product API hoặc bảng nghiệp vụ. Các module đó thuộc prompt sau.

## Module Trainer Management — Prompt 06

### SQL migration

```txt
database/migrations/202607080600_create_trainer_profiles.sql
```

Migration này tạo bảng `trainer_profiles` và có foreign key `user_id -> users(id)`. Vì vậy cần chạy sau migration Auth/RBAC tạo bảng `users`.

### API endpoints

```txt
GET    /api/v1/trainers
GET    /api/v1/trainers/:id
POST   /api/v1/trainers
PUT    /api/v1/trainers/:id
PATCH  /api/v1/trainers/:id/status
```

Query list hỗ trợ:

```txt
page
limit
search
specialization
status = ACTIVE | INACTIVE | ON_LEAVE
```

### Frontend admin

- `/admin/trainers`: list, search, filter, pagination, loading/error/empty state
- `/admin/trainers/new`: add
- `/admin/trainers/:trainerId`: detail
- `/admin/trainers/:trainerId/edit`: edit
- Status có thể cập nhật trực tiếp từ list/detail

### Test nhanh API

```powershell
Invoke-RestMethod "http://localhost:5000/api/v1/trainers?page=1&limit=10"
```

Ví dụ body tạo PT:

```json
{
  "user_id": 12,
  "trainer_code": "PT-2026-001",
  "specialization": "Gym",
  "experience_years": 5,
  "biography": "Huấn luyện sức mạnh và giảm mỡ.",
  "certifications": ["ACE", "NASM"],
  "hire_date": "2026-07-08",
  "status": "ACTIVE"
}
```
