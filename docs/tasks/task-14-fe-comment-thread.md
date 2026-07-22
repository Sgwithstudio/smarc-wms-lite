# Task 14: Frontend — Comment Thread trong Order Detail

**Phase:** 3 — Documents & Comments
**Depends on:** Task 10 (Order Detail Page), Task 12 (API Comments)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`/orders/:id/comments`)

## Mục tiêu
Thêm khu vực trao đổi nhanh (dạng chat đơn giản) vào trang chi tiết đơn hàng.

## Việc cần làm
- [ ] Section "Trao đổi" trong Order Detail: list comment dạng chat (tên người gửi, nội dung, thời gian), ô nhập + nút gửi
- [ ] Auto-scroll xuống comment mới nhất khi load hoặc khi gửi thành công
- [ ] Polling nhẹ (VD mỗi 15-30s) hoặc refetch khi focus lại tab để thấy comment mới từ người khác

## Definition of Done
- Sales và Kho trao đổi qua lại trên cùng 1 đơn, hiển thị đúng thứ tự thời gian, không cần F5 để thấy comment mới (trong khoảng thời gian polling).

## Ghi chú
- Đây là task UI cuối của Phase 3 — sau task này, trang Order Detail đã hoàn chỉnh: thông tin đơn + trạng thái + chứng từ + trao đổi.
