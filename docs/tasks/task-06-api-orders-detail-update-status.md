# Task 6: API Orders — Detail, Update, Status Transition

**Phase:** 2 — Core: Orders
**Depends on:** Task 5 (Orders Create & List)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 8 (State machine trạng thái đơn hàng) — **quan trọng, đọc kỹ**
- `docs/API_CONTRACTS.md` mục 3 (Orders) — phần `GET /orders/:id`, `PATCH /orders/:id`, `PATCH /orders/:id/status`

## Mục tiêu
Xem chi tiết đầy đủ 1 đơn hàng, cho sửa thông tin cơ bản, và cho phép chuyển trạng thái đơn hàng đúng quy tắc nghiệp vụ (state machine).

## Việc cần làm
- [ ] `GET /orders/:id` trả đầy đủ nested: `items`, `documents` (rỗng cho đến Task 11), `timeline` — đúng cấu trúc trong contract
- [ ] `PATCH /orders/:id` sửa thông tin cơ bản — chỉ cho phép khi `status` chưa phải `SHIPPING`/`DELIVERED`/`COMPLETED`/`CANCELLED`
- [ ] `PATCH /orders/:id/status`:
  - Implement state machine đúng theo mục 8 `ARCHITECTURE.md`: `NEW → SENT_TO_WAREHOUSE → PREPARING → READY_TO_SHIP → SHIPPING → DELIVERED → COMPLETED`, và `CANCELLED` từ mọi trạng thái trừ `COMPLETED`
  - Ghi 1 bản ghi mới vào `order_status_history` mỗi lần đổi trạng thái thành công
  - Trả lỗi `409 INVALID_STATUS_TRANSITION` nếu chuyển sai thứ tự
  - Quyền: `WAREHOUSE`/`ADMIN` đổi được hầu hết trạng thái; `SALES` chỉ được đổi sang `CANCELLED` hoặc `COMPLETED`

## Definition of Done
- Test đủ các case chuyển trạng thái hợp lệ và không hợp lệ qua Swagger, đúng mã lỗi.
- `GET /orders/:id` trả đúng toàn bộ nested data.
- Sales sửa đơn khi đã `SHIPPING` bị chặn (`403`/`409` tùy thiết kế, ghi rõ trong response error code).

## Ghi chú
- Đừng để Frontend tự quyết định trạng thái tiếp theo hợp lệ — logic này chỉ nằm ở backend, FE chỉ hiển thị theo response.
