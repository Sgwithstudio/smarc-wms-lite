# ROADMAP.md

## Phase 0 — Chuẩn bị (đã hoàn tất trong session này)
- Tài liệu: `ARCHITECTURE.md`, `API_CONTRACTS.md`, `TASKS.md`, `GIT_WORKFLOW.md`, `DEPLOYMENT.md`
- Khung repo: `backend/`, `frontend/`, `docker/`

## Phase 1 — Nền tảng (Foundation)
- Setup PostgreSQL + Prisma schema
- Auth module (login/refresh/JWT/RBAC)
- CI cơ bản (lint/build)
- **Mục tiêu:** đăng nhập được, có user seed (1 sales, 1 warehouse, 1 admin)

## Phase 2 — Core: Orders
- API tạo/xem/sửa đơn hàng + items
- State machine chuyển trạng thái (`PATCH /orders/:id/status`)
- FE: trang danh sách đơn, tạo đơn, chi tiết đơn
- **Mục tiêu:** Sales tạo đơn → Kho đổi trạng thái, thấy ngay trên UI

## Phase 3 — Documents & Timeline
- Upload/download chứng từ (local disk storage)
- Timeline hiển thị lịch sử trạng thái + comment
- **Mục tiêu:** Kho đính kèm chứng từ, Sales tra cứu đầy đủ trên 1 màn hình

## Phase 4 — UX & Tra cứu
- Filter/search đơn hàng (theo trạng thái, khách hàng, ngày, sales)
- Dashboard tổng quan (số đơn theo trạng thái)
- Responsive UI cho mobile (kho hay dùng điện thoại khi giao hàng)

## Phase 5 — Deploy & Vận hành
- Dockerize backend/frontend, `docker-compose.yml` production
- Setup Cloudflare Tunnel → `smarc-wms.cloud`
- Backup script cho PostgreSQL + uploads volume

## Phase 6 — Mở rộng (tương lai, chưa làm ngay)
- Notification real-time (Zalo/Telegram/email khi đổi trạng thái)
- Export Excel báo cáo đơn hàng
- MinIO/S3 thay local disk khi số lượng file lớn
- Phân quyền chi tiết hơn (theo khu vực/chi nhánh)

> Thứ tự Phase tương ứng thứ tự Task trong `TASKS.md`. Mỗi Task đủ nhỏ để chạy trong 1 session riêng.
