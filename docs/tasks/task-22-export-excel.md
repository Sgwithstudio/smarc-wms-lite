# Task 22: Export Excel danh sách đơn hàng theo filter

**Phase:** 6 — Mở rộng (chưa ưu tiên)
**Depends on:** Task 5 (Orders list + filter)
**Trạng thái:** ⬜ Chưa làm (làm sau, không ưu tiên)

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`GET /orders` — filter params)

## Mục tiêu
Cho phép xuất báo cáo đơn hàng ra Excel để đối soát/báo cáo ngoài hệ thống.

## Việc cần làm
- [ ] `GET /orders/export` — nhận cùng filter params như `GET /orders`, trả file `.xlsx` (dùng lib như `exceljs`)
- [ ] Frontend: nút "Export Excel" trên Order List (Task 8), gọi endpoint với filter hiện tại, trigger download file

## Definition of Done
- Export ra file Excel đúng dữ liệu theo filter đang áp dụng trên UI, mở bằng Excel/Google Sheets không lỗi format.

## Ghi chú
- Chưa ưu tiên — làm khi có nhu cầu báo cáo thực tế từ Sales/quản lý.
