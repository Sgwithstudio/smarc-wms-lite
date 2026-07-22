# TASKS.md — Index Task (mỗi task = 1 file riêng trong `docs/tasks/`)

Quy tắc:
- Mỗi Task = 1 branch git (`feature/task-XX-...`) = có thể chạy ở **1 session Cascade riêng**.
- Đọc `ARCHITECTURE.md` + `API_CONTRACTS.md` trước khi bắt đầu bất kỳ task nào.
- Task ở Phase sau phụ thuộc Task ở Phase trước — nên làm theo thứ tự số.
- Đánh dấu `[x]` khi hoàn thành, commit kèm message theo `GIT_WORKFLOW.md`.

---

## Cách dùng

Mỗi task giờ nằm trong 1 file riêng ở `docs/tasks/task-XX-slug.md`. Khi mở session mới để làm 1 task, chỉ cần đọc:
1. `docs/ARCHITECTURE.md` (tổng quan hệ thống — đọc 1 lần đầu tiên)
2. `docs/API_CONTRACTS.md` (nếu task liên quan API)
3. File task cụ thể trong `docs/tasks/` (đã ghi rõ mục cần đọc, mục tiêu, checklist, Definition of Done)

Đánh dấu `[x]` ở bảng dưới **và** trong file task tương ứng khi hoàn thành.

---

## Phase 1 — Nền tảng
- [x] [Task 1: Setup Backend Skeleton + Database](./tasks/task-01-setup-backend-skeleton.md)
- [ ] [Task 2: API Auth (Login/Refresh/RBAC)](./tasks/task-02-api-auth.md)
- [ ] [Task 3: Users Module (Admin CRUD)](./tasks/task-03-users-module.md)
- [ ] [Task 4: Setup Frontend Skeleton + Auth UI](./tasks/task-04-frontend-skeleton-auth-ui.md)

## Phase 2 — Core: Orders
- [ ] [Task 5: API Orders — Create & List](./tasks/task-05-api-orders-create-list.md)
- [ ] [Task 6: API Orders — Detail, Update, Status Transition](./tasks/task-06-api-orders-detail-update-status.md)
- [ ] [Task 7: API Meta Endpoints](./tasks/task-07-api-meta-endpoints.md)
- [ ] [Task 8: Frontend — Order List Page](./tasks/task-08-fe-order-list-page.md)
- [ ] [Task 9: Frontend — Create Order Form](./tasks/task-09-fe-create-order-form.md)
- [ ] [Task 10: Frontend — Order Detail Page + Status Update](./tasks/task-10-fe-order-detail-status-update.md)

## Phase 3 — Documents & Comments
- [ ] [Task 11: API Documents Upload/Download](./tasks/task-11-api-documents-upload-download.md)
- [ ] [Task 12: API Comments](./tasks/task-12-api-comments.md)
- [ ] [Task 13: Frontend — Document Upload/List trong Order Detail](./tasks/task-13-fe-document-upload-list.md)
- [ ] [Task 14: Frontend — Comment Thread trong Order Detail](./tasks/task-14-fe-comment-thread.md)

## Phase 4 — UX & Tra cứu
- [ ] [Task 15: Dashboard tổng quan](./tasks/task-15-dashboard.md)
- [ ] [Task 16: Cải thiện tìm kiếm & Responsive](./tasks/task-16-search-responsive.md)

## Phase 5 — Deploy & Vận hành (làm khi có server thật)
- [ ] [Task 17: Dockerize Backend & Frontend](./tasks/task-17-dockerize.md)
- [ ] [Task 18: Docker Compose Production](./tasks/task-18-docker-compose-production.md)
- [ ] [Task 19: Cloudflare Tunnel Setup](./tasks/task-19-cloudflare-tunnel.md)
- [ ] [Task 20: Backup & Vận hành](./tasks/task-20-backup-ops.md)

## Phase 6 — Mở rộng (làm sau, chưa ưu tiên)
- [ ] [Task 21: Notification qua Email/Telegram khi đổi trạng thái đơn](./tasks/task-21-notification.md)
- [ ] [Task 22: Export Excel danh sách đơn hàng theo filter](./tasks/task-22-export-excel.md)
- [ ] [Task 23: Migrate storage sang MinIO/S3](./tasks/task-23-migrate-storage-s3.md)
- [ ] [Task 24: CI/CD GitHub Actions tự động build & deploy](./tasks/task-24-cicd.md)
