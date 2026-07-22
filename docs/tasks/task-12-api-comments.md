# Task 12: API Comments

**Phase:** 3 — Documents & Comments
**Depends on:** Task 6 (Orders detail đã có)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`POST /orders/:id/comments`, `GET /orders/:id/comments`)

## Mục tiêu
Cho Sales và Kho trao đổi nhanh trên từng đơn hàng mà không cần quay lại Outlook.

## Việc cần làm
- [ ] `POST /orders/:id/comments` — body `{ content }`, gán `userId` từ JWT hiện tại
- [ ] `GET /orders/:id/comments` — trả danh sách sort theo `createdAt` tăng dần, kèm tên người comment

## Definition of Done
- Sales và Kho comment qua lại trên cùng 1 đơn, thứ tự đúng theo thời gian tạo.
- Comment rỗng/quá dài (nếu có giới hạn) trả lỗi validate rõ ràng.

## Ghi chú
- Task nhỏ, độc lập với Task 11 — có thể làm song song nếu chạy 2 session khác nhau, không đụng code chung ngoài `orders` module.
