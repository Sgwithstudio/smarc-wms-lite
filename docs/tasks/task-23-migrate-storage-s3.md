# Task 23: Migrate storage sang MinIO/S3

**Phase:** 6 — Mở rộng (chưa ưu tiên)
**Depends on:** Task 11 (StorageService interface đã có)
**Trạng thái:** ⬜ Chưa làm (làm sau, không ưu tiên)

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 9 (StorageService abstraction)
- Code hiện tại: `LocalDiskStorageService` (từ Task 11)

## Mục tiêu
Chuyển lưu trữ chứng từ từ local disk sang MinIO/S3 khi số lượng file lớn, cần khả năng scale/tách server.

## Việc cần làm
- [ ] Thêm service MinIO vào `docker-compose.yml` (hoặc dùng S3 thật nếu có)
- [ ] Viết `S3StorageService` implement cùng interface `StorageService` (Task 11) — `saveFile`, `getFileUrl` (dùng presigned URL), `deleteFile`
- [ ] Đổi binding trong DI container (NestJS module) để dùng `S3StorageService` thay `LocalDiskStorageService` qua config/env, không sửa code business logic ở `documents` module
- [ ] Viết script migrate dữ liệu file cũ từ `uploads/` sang bucket mới (nếu đã có dữ liệu thật)

## Definition of Done
- Upload/download/xoá chứng từ hoạt động đúng như trước, dữ liệu nằm trên MinIO/S3.
- Không phải sửa code ở `documents` module/controller — chỉ đổi implementation storage.

## Ghi chú
- Chưa ưu tiên — chỉ làm khi dung lượng `uploads/` local trở thành vấn đề thực tế.
