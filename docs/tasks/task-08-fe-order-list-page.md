# Task 8: Frontend — Order List Page

**Phase:** 2 — Core: Orders
**Depends on:** Task 4 (FE skeleton), Task 5 (API list), Task 7 (Meta endpoints)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`GET /orders`) và mục 5 (Meta)
- `docs/ARCHITECTURE.md` mục 7 (Cấu trúc thư mục frontend)

## Mục tiêu
Trang danh sách đơn hàng để Sales/Kho xem tổng quan, filter theo nhu cầu.

## Việc cần làm
- [ ] Trang danh sách đơn hàng: table (`orderCode`, `customerName`, `status`, `salesName`, `createdAt`) + filter (status, keyword, khoảng ngày) + pagination
- [ ] Badge màu theo trạng thái, dùng label lấy từ `GET /meta/order-statuses` (không hardcode tiếng Việt trong component)
- [ ] Dùng React Query fetch danh sách, cache theo query key gồm filter/page; polling mỗi 30s để cập nhật gần real-time
- [ ] Click vào 1 dòng → điều hướng sang trang chi tiết (Task 10, route có thể tạo trước dạng placeholder)

## Definition of Done
- Sales/Kho xem được danh sách đơn, filter hoạt động đúng, phân trang đúng.
- Đổi trạng thái ở backend (test qua Swagger) → sau tối đa 30s tự cập nhật trên list không cần F5.

## Ghi chú
- Nếu Task 10 (trang chi tiết) chưa xong, tạo route placeholder `/orders/:id` tạm hiển thị "Coming soon" để không lỗi điều hướng.
