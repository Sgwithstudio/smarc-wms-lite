# TASKS.md — Task list chia theo module độc lập

Quy tắc:
- Mỗi Task = 1 branch git (`feature/task-XX-...`) = có thể chạy ở **1 session Cascade riêng**.
- Đọc `ARCHITECTURE.md` + `API_CONTRACTS.md` trước khi bắt đầu bất kỳ task nào.
- Task ở Phase sau phụ thuộc Task ở Phase trước — nên làm theo thứ tự số.
- Đánh dấu `[x]` khi hoàn thành, commit kèm message theo `GIT_WORKFLOW.md`.

---

## Phase 1 — Nền tảng

### Task 1: Setup Backend Skeleton + Database
- [ ] Init NestJS project trong `backend/` (`nest new backend --package-manager npm`)
- [ ] Cài Prisma, kết nối PostgreSQL (đọc `DATABASE_URL` từ `.env`)
- [ ] Viết `prisma/schema.prisma` đầy đủ theo mục 5.2 `ARCHITECTURE.md` (users, orders, order_items, order_documents, order_status_history, order_comments + enum)
- [ ] Chạy migration đầu tiên, tạo seed script (`prisma/seed.ts`) tạo 3 user mẫu: sales@demo.com / warehouse@demo.com / admin@demo.com
- [ ] Cấu hình `ConfigModule` validate env (`PORT`, `DATABASE_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`)
- **Definition of Done:** `npm run start:dev` chạy được, kết nối DB thành công, `npx prisma studio` thấy đủ bảng + 3 user seed.

### Task 2: API Auth (Login/Refresh/RBAC)
- [ ] Module `auth`: `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me`
- [ ] JWT strategy (access token 15p, refresh token 7 ngày) — theo `API_CONTRACTS.md` mục 1
- [ ] `RolesGuard` + decorator `@Roles('SALES','WAREHOUSE','ADMIN')`
- [ ] Hash password bằng `bcrypt`
- [ ] Swagger doc tự động tại `/api/docs`
- **Definition of Done:** Login bằng 3 user seed trả đúng token/role; gọi endpoint có `@Roles` sai role trả `403`.

### Task 3: Users Module (Admin CRUD)
- [ ] `GET/POST/PATCH/DELETE /users` — chỉ `ADMIN`
- [ ] Validate email unique, DTO validation (`class-validator`)
- **Definition of Done:** Admin tạo/sửa/khoá được user qua Postman/Swagger; Sales/Warehouse gọi bị `403`.

### Task 4: Setup Frontend Skeleton + Auth UI
- [ ] Init Vite React TS trong `frontend/`
- [ ] Cài TailwindCSS + shadcn/ui, cấu hình theme cơ bản
- [ ] Trang Login gọi `POST /auth/login`, lưu token (memory + refresh qua httpOnly cookie hoặc localStorage — quyết định & ghi chú trong code)
- [ ] Route guard theo role (redirect nếu chưa login)
- [ ] Layout chung: sidebar + header hiển thị tên user/role, nút logout
- **Definition of Done:** Đăng nhập 3 role, vào được layout chính, logout xoá token & redirect login.

---

## Phase 2 — Core: Orders

### Task 5: API Orders — Create & List
- [ ] Module `orders`: `POST /orders`, `GET /orders` (filter + pagination theo `API_CONTRACTS.md` mục 3)
- [ ] Sinh `orderCode` tự động format `ORD-YYYYMMDD-NNNN`
- [ ] Tạo `order_items` kèm theo khi tạo order (nested write)
- [ ] Tự tạo `order_status_history` record đầu tiên (`NEW`) khi tạo order
- **Definition of Done:** Sales tạo đơn có items, list trả đúng dữ liệu + phân trang.

### Task 6: API Orders — Detail, Update, Status Transition
- [ ] `GET /orders/:id` trả đầy đủ nested (items, documents, timeline) theo contract
- [ ] `PATCH /orders/:id` sửa thông tin cơ bản (chỉ khi status chưa `SHIPPING`)
- [ ] `PATCH /orders/:id/status` implement state machine (mục 8 `ARCHITECTURE.md`), ghi `order_status_history`, trả `409 INVALID_STATUS_TRANSITION` nếu sai
- [ ] Guard quyền: WAREHOUSE/ADMIN đổi hầu hết trạng thái; SALES chỉ đổi sang `CANCELLED` hoặc `COMPLETED`
- **Definition of Done:** Test đủ các case chuyển trạng thái hợp lệ/không hợp lệ bằng Swagger.

### Task 7: API Meta Endpoints
- [ ] `GET /meta/order-statuses`, `GET /meta/document-types` (đọc từ enum + label map tập trung 1 file constants)
- **Definition of Done:** FE có thể gọi lấy list label tiếng Việt.

### Task 8: Frontend — Order List Page
- [ ] Trang danh sách đơn hàng: table + filter (status, keyword, ngày) + pagination
- [ ] Badge màu theo trạng thái (dùng label từ `/meta/order-statuses`)
- [ ] React Query fetch + cache, polling mỗi 30s để cập nhật gần real-time
- **Definition of Done:** Sales/Kho xem được danh sách, filter hoạt động đúng.

### Task 9: Frontend — Create Order Form
- [ ] Form tạo đơn: thông tin khách hàng (free text) + danh sách items (dynamic add/remove row)
- [ ] Validate client-side (React Hook Form + zod) khớp với DTO backend
- **Definition of Done:** Tạo đơn thành công, redirect sang trang chi tiết đơn vừa tạo.

### Task 10: Frontend — Order Detail Page + Status Update
- [ ] Hiển thị đầy đủ thông tin đơn + items
- [ ] Khu vực đổi trạng thái (dropdown chỉ hiện các trạng thái hợp lệ tiếp theo) + note
- [ ] Hiển thị timeline (list trạng thái theo thời gian, người cập nhật)
- **Definition of Done:** Kho đổi trạng thái trên UI, Sales load lại thấy trạng thái mới + timeline.

---

## Phase 3 — Documents & Comments

### Task 11: API Documents Upload/Download
- [ ] `StorageService` interface + implementation `LocalDiskStorageService` (lưu vào `backend/uploads/{orderId}/`)
- [ ] `POST /orders/:orderId/documents` (multipart, giới hạn size/type theo contract)
- [ ] `GET /documents/:id/download` (stream file, kiểm tra quyền truy cập)
- [ ] `DELETE /documents/:id`
- **Definition of Done:** Upload PDF/ảnh qua Swagger, download lại đúng file, xoá file vật lý khi delete record.

### Task 12: API Comments
- [ ] `POST /orders/:id/comments`, `GET /orders/:id/comments`
- **Definition of Done:** Sales/Kho comment qua lại trên 1 đơn, thứ tự đúng theo thời gian.

### Task 13: Frontend — Document Upload/List trong Order Detail
- [ ] Khu vực upload chứng từ (chọn loại chứng từ + file), progress bar
- [ ] List chứng từ đã upload, nút download/xoá (theo quyền)
- **Definition of Done:** Kho upload chứng từ, Sales thấy ngay & download được.

### Task 14: Frontend — Comment Thread trong Order Detail
- [ ] Khu vực comment dạng chat đơn giản, auto-scroll, hiển thị tên + thời gian
- **Definition of Done:** Trao đổi qua lại giữa 2 role trên cùng 1 đơn, hiển thị đúng thứ tự.

---

## Phase 4 — UX & Tra cứu

### Task 15: Dashboard tổng quan
- [ ] `GET /orders/stats` (API mới) trả số lượng đơn theo từng status
- [ ] FE: trang Dashboard hiển thị card/tổng theo trạng thái, link nhanh vào list đã filter
- **Definition of Done:** Số liệu đúng với dữ liệu thật trong DB.

### Task 16: Cải thiện tìm kiếm & Responsive
- [ ] Search theo `orderCode`/`customerName` (debounce input)
- [ ] Responsive layout cho mobile (đặc biệt Order Detail — Kho dùng điện thoại khi giao hàng)
- **Definition of Done:** Test trên viewport mobile, các action chính (đổi trạng thái, upload ảnh) dùng được.

---

## Phase 5 — Deploy & Vận hành

### Task 17: Dockerize Backend & Frontend
- [ ] `backend/Dockerfile` (multi-stage build, production image nhẹ)
- [ ] `frontend/Dockerfile` (build static, copy vào Nginx image)
- [ ] `docker/nginx.conf` (serve static + proxy `/api` → `backend:3000`)
- **Definition of Done:** `docker build` thành công 2 image, chạy container riêng lẻ trả đúng response.

### Task 18: Docker Compose Production
- [ ] `docker/docker-compose.yml`: services `postgres`, `backend`, `frontend` (nginx), volumes cho DB data + uploads
- [ ] `.env.example` đầy đủ biến cần thiết
- [ ] Healthcheck cho từng service
- **Definition of Done:** `docker compose up -d` chạy toàn bộ stack trên máy local, truy cập `http://localhost` thấy app hoạt động đầy đủ.

### Task 19: Cloudflare Tunnel Setup
- [ ] Thêm service `cloudflared` vào compose (hoặc chạy như systemd service riêng trên host — xem `DEPLOYMENT.md`)
- [ ] Cấu hình tunnel trỏ `smarc-wms.cloud` → `nginx:80`
- **Definition of Done:** Truy cập `https://smarc-wms.cloud` từ Internet thấy đúng app, HTTPS hợp lệ.

### Task 20: Backup & Vận hành
- [ ] Script backup PostgreSQL định kỳ (`pg_dump` + cron) lưu ra thư mục ngoài container
- [ ] Backup thư mục `uploads/` định kỳ
- [ ] Tài liệu ngắn `docs/RUNBOOK.md`: cách restart, xem log, restore backup
- **Definition of Done:** Chạy thử backup + restore trên môi trường test, dữ liệu khôi phục đúng.

---

## Phase 6 — Mở rộng (làm sau, chưa ưu tiên)
- [ ] Task 21: Notification qua Email/Telegram khi đổi trạng thái đơn
- [ ] Task 22: Export Excel danh sách đơn hàng theo filter
- [ ] Task 23: Migrate storage sang MinIO/S3 (đổi implementation `StorageService`)
- [ ] Task 24: CI/CD GitHub Actions tự động build & deploy khi merge vào `main`
