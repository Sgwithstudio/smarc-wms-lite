# Task 11: API Documents Upload/Download

**Phase:** 3 — Documents & Comments
**Depends on:** Task 6 (Orders detail đã có)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 9 (StorageService abstraction)
- `docs/API_CONTRACTS.md` mục 4 (Documents)

## Mục tiêu
Cho phép đính kèm chứng từ (packing list, invoice, delivery note...) vào từng đơn hàng, lưu trữ và tải lại được.

## Việc cần làm
- [ ] Định nghĩa `StorageService` interface (`saveFile`, `getFileUrl`, `deleteFile`) trong `backend/src/common` (hoặc module riêng `storage`)
- [ ] Implement `LocalDiskStorageService`: lưu file vào `backend/uploads/{orderId}/{uuid}-{filename}`
- [ ] `POST /orders/:orderId/documents` (multipart form-data, field `file` + `docType`) — giới hạn 10MB, chỉ nhận `pdf, jpg, png, docx, xlsx` (đọc `MAX_UPLOAD_SIZE_MB` từ env)
- [ ] `GET /documents/:id/download` — stream file, kiểm tra user có quyền xem đơn hàng đó không trước khi cho tải
- [ ] `DELETE /documents/:id` — chỉ `ADMIN` hoặc chính người upload; xoá cả record DB và file vật lý

## Definition of Done
- Upload PDF/ảnh qua Swagger thành công, ghi đúng `order_documents`.
- Download trả về đúng file gốc (kiểm tra tên file, nội dung không hỏng).
- Xoá document → file vật lý trên disk cũng bị xoá.
- Upload file sai định dạng/quá size trả lỗi rõ ràng.

## Ghi chú
- `StorageService` là interface — Task 23 (Phase 6, tương lai) sẽ thêm implementation MinIO/S3 mà không sửa business logic ở đây.
