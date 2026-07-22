# Task 7: API Meta Endpoints

**Phase:** 2 — Core: Orders
**Depends on:** Task 1 (schema enum đã có)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 5.1 (Enum), mục 9 (Khả năng tùy biến cao)
- `docs/API_CONTRACTS.md` mục 5 (Meta)

## Mục tiêu
Cung cấp danh sách enum (trạng thái đơn, loại chứng từ) kèm label tiếng Việt cho Frontend, tránh hardcode ở FE.

## Việc cần làm
- [ ] Tạo 1 file constants tập trung (VD `backend/src/common/constants/order-status.constant.ts`) map `OrderStatus` → label tiếng Việt, tương tự cho `DocumentType`
- [ ] `GET /meta/order-statuses`, `GET /meta/document-types` — không cần auth (hoặc auth nhẹ, tùy quyết định), trả đúng format trong contract mục 5

## Definition of Done
- Gọi 2 endpoint trả đúng danh sách `{ value, label }`.
- Khi cần thêm/đổi label, chỉ sửa 1 file constants, không phải sửa nhiều nơi.

## Ghi chú
- Task nhỏ, có thể làm song song với Task 5/6 nếu cần, không phụ thuộc lẫn nhau ngoài Task 1.
