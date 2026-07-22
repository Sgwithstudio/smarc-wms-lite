# Task 3: Users Module (Admin CRUD)

**Phase:** 1 — Nền tảng
**Depends on:** Task 2 (API Auth)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 2 (Users)
- `docs/ARCHITECTURE.md` mục 4 (Vai trò & phân quyền)

## Mục tiêu
Cho phép Admin quản lý danh sách người dùng (Sales/Warehouse/Admin) mà không cần vào thẳng DB.

## Việc cần làm
- [ ] `GET /users` (filter `?role=`), `POST /users`, `PATCH /users/:id`, `DELETE /users/:id` — chỉ role `ADMIN` được gọi
- [ ] DTO validate (`class-validator`): email unique, password tối thiểu 6 ký tự, role thuộc enum `UserRole`
- [ ] `DELETE /users/:id` là soft-delete (`is_active = false`), không xoá cứng bản ghi
- [ ] Áp dụng `RolesGuard` từ Task 2 cho toàn bộ endpoint trong module này

## Definition of Done
- Admin tạo/sửa/khoá được user qua Swagger.
- Sales/Warehouse gọi bất kỳ endpoint trong module này đều trả `403`.
- Email trùng trả lỗi `409`/`400` theo format contract.

## Ghi chú
- Không cần UI riêng cho module này ở FE trong phạm vi Task 4-16 (không có trong `TASKS.md` chính) — nếu cần trang quản lý user, bổ sung task riêng sau.
