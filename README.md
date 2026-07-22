# SMARC WMS-Lite — Hệ thống theo dõi đơn hàng cho Sales & Kho vận

Hệ thống nội bộ giúp **Sales** báo đơn hàng cho **Kho vận**, lưu trữ **chứng từ giao hàng**, và tra cứu **tiến độ/lịch sử giao hàng** theo thời gian thực. Hệ thống **không** quản lý dữ liệu sản phẩm/khách hàng (master data) — chỉ tập trung vào vòng đời của **Đơn hàng (Order)**.

> Domain: https://smarc-wms.cloud/
> Deploy: Docker Compose trên Ubuntu Server (24/7), expose qua Cloudflare Tunnel.

## Tài liệu dự án

| File | Nội dung |
|---|---|
| [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) | Kiến trúc hệ thống, tech stack, DB schema, sơ đồ deploy |
| [`docs/ROADMAP.md`](./docs/ROADMAP.md) | Các giai đoạn (phase) phát triển |
| [`docs/TASKS.md`](./docs/TASKS.md) | Index task — mỗi task là 1 file riêng trong `docs/tasks/`, chạy độc lập 1 session |
| [`docs/tasks/`](./docs/tasks/) | 24 file task chi tiết (checklist, tài liệu cần đọc, Definition of Done) |
| [`docs/API_CONTRACTS.md`](./docs/API_CONTRACTS.md) | Chuẩn giao tiếp API giữa Frontend và Backend |
| [`docs/GIT_WORKFLOW.md`](./docs/GIT_WORKFLOW.md) | Quy tắc nhánh git, commit convention |
| [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) | Hướng dẫn deploy Docker + Cloudflare Tunnel trên Ubuntu |

## Cấu trúc thư mục

```
project/
├── backend/          # NestJS API (chưa khởi tạo — xem TASKS.md Task 1)
├── frontend/          # React + Vite SPA (chưa khởi tạo — xem TASKS.md Task 1)
├── docker/            # docker-compose.yml, Dockerfile, nginx config, .env.example
├── docs/              # Toàn bộ tài liệu dự án (đọc trước khi code)
└── README.md
```

## Tech stack tóm tắt

- **Backend**: NestJS (TypeScript) + PostgreSQL + Prisma ORM + JWT Auth + Swagger
- **Frontend**: React + Vite + TypeScript + TailwindCSS + shadcn/ui + React Query
- **File storage**: Local disk volume qua Storage abstraction (dễ swap sang MinIO/S3 sau)
- **Reverse proxy**: Nginx (serve frontend build + proxy `/api` → backend)
- **Deploy**: Docker Compose trên Ubuntu, expose qua Cloudflare Tunnel (không cần mở port)

## Bắt đầu

1. Đọc `docs/ARCHITECTURE.md` để hiểu toàn bộ hệ thống.
2. Đọc `docs/TASKS.md`, chọn Task theo thứ tự (Task 1 → Task N), mỗi task có thể chạy ở 1 session Cascade riêng.
3. Theo `docs/GIT_WORKFLOW.md` để tạo branch tương ứng với từng task.
4. Khi sẵn sàng lên server, theo `docs/DEPLOYMENT.md`.
