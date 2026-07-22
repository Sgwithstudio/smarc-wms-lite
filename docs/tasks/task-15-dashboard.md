# Task 15: Dashboard tổng quan

**Phase:** 4 — UX & Tra cứu
**Depends on:** Task 6 (Orders API), Task 8 (FE order list đã có để link qua)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (Orders) — endpoint `/orders/stats` là API MỚI, chưa có trong contract gốc, cần bổ sung khi làm task này

## Mục tiêu
Cho Sales/Kho/Admin thấy nhanh tổng số đơn theo từng trạng thái ngay khi vào hệ thống.

## Việc cần làm
- [ ] Backend: `GET /orders/stats` trả `{ status, count }[]` — group by status (có thể filter theo khoảng ngày `?from=&to=`)
- [ ] **Cập nhật `docs/API_CONTRACTS.md`** thêm mục endpoint này sau khi implement xong (giữ tài liệu đồng bộ với code)
- [ ] Frontend: trang Dashboard — card/tổng số theo từng trạng thái (dùng label từ `/meta/order-statuses`), click vào card → điều hướng sang Order List đã filter theo status đó

## Definition of Done
- Số liệu trên Dashboard đúng khớp với dữ liệu thật trong DB (so sánh bằng query trực tiếp).
- Click card điều hướng đúng, filter áp dụng đúng trên trang list.
- `API_CONTRACTS.md` đã được cập nhật với endpoint mới.

## Ghi chú
- Đặt Dashboard làm trang mặc định sau khi login (route `/`) nếu phù hợp UX — quyết định layout điều hướng khi thực hiện task.
