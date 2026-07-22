# Task 1: Setup Backend Skeleton + Database

**Phase:** 1 — Nền tảng
**Depends on:** Không có (task đầu tiên)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 2 (Tech stack), mục 5 (Domain model & DB schema), mục 6 (Cấu trúc thư mục backend)
- Không cần đọc `API_CONTRACTS.md` cho task này (chưa có API).

## Mục tiêu
Khởi tạo project backend NestJS, kết nối PostgreSQL qua Prisma, tạo đầy đủ schema DB theo thiết kế, có seed data để các task sau dùng để test.

## Việc cần làm
- [ ] Init NestJS project trong `backend/` (`nest new backend --package-manager npm`)
- [ ] Cài Prisma, kết nối PostgreSQL (đọc `DATABASE_URL` từ `.env`)
- [ ] Viết `prisma/schema.prisma` đầy đủ theo mục 5.2 `ARCHITECTURE.md`:
  - `users`, `orders`, `order_items`, `order_documents`, `order_status_history`, `order_comments`
  - Enum: `UserRole`, `OrderStatus`, `DocumentType`
- [ ] Chạy migration đầu tiên (`npx prisma migrate dev --name init`)
- [ ] Tạo seed script (`prisma/seed.ts`) tạo 3 user mẫu:
  - `sales@demo.com` (role SALES)
  - `warehouse@demo.com` (role WAREHOUSE)
  - `admin@demo.com` (role ADMIN)
- [ ] Cấu hình `ConfigModule` validate env (`PORT`, `DATABASE_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`)
- [ ] Tạo file `backend/.env.example` liệt kê đầy đủ biến cần thiết

## Definition of Done
- `npm run start:dev` chạy được, kết nối DB thành công.
- `npx prisma studio` thấy đủ 6 bảng + 3 user seed.
- Không có lỗi TypeScript/lint khi build.

## Ghi chú
- Đây là task nền tảng — mọi task sau đều phụ thuộc schema này. Nếu cần đổi cấu trúc DB sau này, phải cập nhật lại `docs/ARCHITECTURE.md` mục 5.
