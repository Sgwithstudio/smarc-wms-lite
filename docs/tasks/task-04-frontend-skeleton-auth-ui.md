# Task 4: Setup Frontend Skeleton + Auth UI

**Phase:** 1 — Nền tảng
**Depends on:** Task 2 (API Auth phải chạy được để test login)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 2 (Tech stack), mục 7 (Cấu trúc thư mục frontend)
- `docs/API_CONTRACTS.md` mục 1 (Auth)

## Mục tiêu
Khởi tạo project frontend, có màn hình đăng nhập hoạt động thật với backend, và layout chung cho toàn hệ thống.

## Việc cần làm
- [ ] Init Vite React TS trong `frontend/`
- [ ] Cài TailwindCSS + shadcn/ui, cấu hình theme cơ bản
- [ ] Tạo `src/api/` với axios client trỏ `VITE_API_BASE_URL`, tự đính `Authorization` header
- [ ] Trang Login gọi `POST /auth/login`, lưu token (quyết định lưu ở đâu — localStorage hoặc memory + refresh — và ghi rõ lý do bằng comment ngắn trong code)
- [ ] Cơ chế tự refresh token khi access token hết hạn (401 → gọi `/auth/refresh` → retry request)
- [ ] Route guard: chưa login → redirect `/login`; đã login → vào layout chính
- [ ] Layout chung: sidebar + header hiển thị tên user/role, nút logout

## Definition of Done
- Đăng nhập được với cả 3 role (dùng user seed từ Task 1).
- Refresh trang không bị mất session (nếu chọn lưu persistent).
- Logout xoá token & redirect về `/login`.

## Ghi chú
- Cấu trúc `src/features/` sẽ được dùng lại ở Task 8-16 — tạo sẵn khung `features/auth/`, `features/orders/`, `features/documents/` (rỗng, chỉ để đúng cấu trúc).
