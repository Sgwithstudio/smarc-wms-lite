# Task 10: Frontend — Order Detail Page + Status Update

**Phase:** 2 — Core: Orders
**Depends on:** Task 6 (API detail/status), Task 7 (Meta), Task 8 (route đã tạo placeholder)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`GET /orders/:id`, `PATCH /orders/:id/status`)
- `docs/ARCHITECTURE.md` mục 8 (State machine) — để biết trạng thái tiếp theo hợp lệ hiển thị trong dropdown

## Mục tiêu
Màn hình trung tâm để cả Sales và Kho theo dõi/thao tác trên 1 đơn hàng cụ thể.

## Việc cần làm
- [ ] Hiển thị đầy đủ thông tin đơn hàng + bảng items
- [ ] Khu vực đổi trạng thái: dropdown chỉ hiện các trạng thái kế tiếp hợp lệ (dựa theo `status` hiện tại + state machine) + ô note
- [ ] Gọi `PATCH /orders/:id/status`, xử lý lỗi `409 INVALID_STATUS_TRANSITION` (hiển thị thông báo rõ ràng)
- [ ] Hiển thị timeline: list trạng thái theo thời gian (status, note, người cập nhật, thời điểm) — sort mới nhất lên đầu hoặc cuối (quyết định + giữ nhất quán)
- [ ] Ẩn/hiện khu vực đổi trạng thái theo role hiện tại (Sales chỉ thấy option `CANCELLED`/`COMPLETED`)

## Definition of Done
- Kho đổi trạng thái trên UI thành công, timeline cập nhật ngay.
- Sales load lại trang thấy đúng trạng thái mới nhất + đầy đủ timeline.
- Thử đổi trạng thái không hợp lệ (nếu lọt qua UI) → hiển thị lỗi thân thiện, không crash trang.

## Ghi chú
- Đây là màn hình sẽ được Task 13 (Documents) và Task 14 (Comments) bổ sung thêm section — giữ layout dạng tab hoặc section rõ ràng để dễ chèn thêm.
