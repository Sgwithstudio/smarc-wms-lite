# Task 9: Frontend — Create Order Form

**Phase:** 2 — Core: Orders
**Depends on:** Task 4 (FE skeleton), Task 5 (API create)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`POST /orders`) — chú ý cấu trúc `items[]`

## Mục tiêu
Cho Sales tạo đơn hàng mới trực tiếp trên UI, thay thế việc báo đơn qua Outlook.

## Việc cần làm
- [ ] Form tạo đơn: thông tin khách hàng (`customerName`, `customerContact`, `shippingAddress`, `note` — toàn bộ free text)
- [ ] Danh sách items dạng bảng động: thêm/xoá dòng (`itemName`, `quantity`, `unit`, `note`)
- [ ] Validate client-side bằng React Hook Form + zod, khớp đúng ràng buộc DTO backend (bắt buộc `customerName`, ít nhất 1 item, `quantity > 0`)
- [ ] Submit gọi `POST /orders`, xử lý lỗi validate trả từ backend (mục 6 `API_CONTRACTS.md` — hiển thị lỗi theo field)
- [ ] Sau khi tạo thành công, redirect sang trang chi tiết đơn vừa tạo (`/orders/:id`)

## Definition of Done
- Tạo đơn với nhiều items thành công, chuyển sang trang chi tiết đúng đơn.
- Submit thiếu field bắt buộc hiển thị lỗi rõ ràng ngay trên form, không cần chờ gọi API (validate client-side trước).

## Ghi chú
- Chỉ role `SALES`/`ADMIN` được thấy nút "Tạo đơn hàng" trên UI (ẩn với `WAREHOUSE`), nhưng validate quyền thật vẫn nằm ở backend (Task 5).
