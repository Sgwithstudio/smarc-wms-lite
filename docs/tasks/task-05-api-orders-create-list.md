# Task 5: API Orders — Create & List

**Phase:** 2 — Core: Orders
**Depends on:** Task 2 (Auth/RBAC)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 5 (Domain model), mục 8 (State machine)
- `docs/API_CONTRACTS.md` mục 3 (Orders) — phần `POST /orders` và `GET /orders`

## Mục tiêu
Cho phép Sales tạo đơn hàng mới (kèm danh sách hàng hoá) và xem danh sách đơn hàng có filter/phân trang.

## Việc cần làm
- [ ] Module `orders`: `POST /orders`, `GET /orders`
- [ ] `POST /orders` chỉ role `SALES`, `ADMIN`
- [ ] Sinh `orderCode` tự động format `ORD-YYYYMMDD-NNNN` (NNNN reset theo ngày)
- [ ] Tạo `order_items` kèm theo khi tạo order (nested write, theo body mẫu trong contract)
- [ ] Tự tạo bản ghi `order_status_history` đầu tiên (status `NEW`) khi tạo order thành công
- [ ] `GET /orders` hỗ trợ query: `status`, `salesId`, `keyword`, `page`, `limit`, `from`, `to` — trả đúng field summary trong contract

## Definition of Done
- Sales tạo đơn có nhiều items, response đúng format contract.
- List trả đúng dữ liệu, phân trang đúng (`meta.total`, `meta.page`).
- Filter theo từng query param hoạt động đúng.

## Ghi chú
- `orderCode` phải unique — xử lý race condition khi 2 request tạo đơn cùng lúc trong cùng ngày (dùng transaction hoặc sequence riêng).
