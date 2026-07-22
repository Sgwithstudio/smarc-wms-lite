# Task 2: API Auth (Login/Refresh/RBAC)

**Phase:** 1 — Nền tảng
**Depends on:** Task 1 (Setup Backend Skeleton + Database)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 4 (Vai trò & phân quyền)
- `docs/API_CONTRACTS.md` mục 1 (Auth) và phần "Response envelope chuẩn" ở đầu file

## Mục tiêu
Xây dựng module xác thực: login, refresh token, lấy thông tin user hiện tại, và cơ chế phân quyền theo role (RBAC) để các module sau dùng chung.

## Việc cần làm
- [ ] Module `auth`: `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me` — đúng request/response format trong `API_CONTRACTS.md` mục 1
- [ ] JWT strategy: access token hạn 15 phút, refresh token hạn 7 ngày (đọc từ env `JWT_ACCESS_EXPIRES`, `JWT_REFRESH_EXPIRES`)
- [ ] `RolesGuard` + decorator `@Roles('SALES','WAREHOUSE','ADMIN')` dùng chung cho toàn app
- [ ] Hash password bằng `bcrypt` khi tạo/seed user
- [ ] Bọc response theo envelope chuẩn (`success/data` hoặc `success/error`) — dùng 1 interceptor/filter chung để mọi module sau tự động theo format này
- [ ] Swagger doc tự động tại `/api/docs`

## Definition of Done
- Login bằng 3 user seed (từ Task 1) trả đúng `accessToken`, `refreshToken`, `user.role`.
- Gọi 1 endpoint test có `@Roles` sai role trả `403` đúng format lỗi trong contract.
- Swagger `/api/docs` hiển thị đủ 3 endpoint.

## Ghi chú
- Interceptor bọc response envelope tạo ở đây sẽ được toàn bộ task API sau (Task 3, 5, 6, 7, 11, 12) tái sử dụng — không viết lại.
