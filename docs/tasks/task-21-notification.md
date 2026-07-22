# Task 21: Notification qua Email/Telegram khi đổi trạng thái đơn

**Phase:** 6 — Mở rộng (chưa ưu tiên)
**Depends on:** Task 6 (Orders status transition)
**Trạng thái:** ⬜ Chưa làm (làm sau, không ưu tiên)

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 9 (Khả năng tùy biến cao — phần Notification qua `EventEmitter`)

## Mục tiêu
Chủ động báo cho Sales khi đơn hàng đổi trạng thái, không cần vào hệ thống kiểm tra thủ công.

## Việc cần làm
- [ ] Bắn event `order.status.changed` (dùng `@nestjs/event-emitter`) mỗi khi `PATCH /orders/:id/status` thành công
- [ ] Module `notifications` subscribe event, gửi email (SMTP) hoặc Telegram bot message tới Sales phụ trách đơn đó
- [ ] Cấu hình bật/tắt notification qua env (tránh spam khi test)

## Definition of Done
- Đổi trạng thái đơn → Sales phụ trách nhận được email/Telegram trong vòng vài giây.
- Tắt notification qua env không làm ảnh hưởng luồng đổi trạng thái chính.

## Ghi chú
- Chưa ưu tiên — chỉ làm khi Phase 1-5 đã ổn định và có nhu cầu thực tế.
