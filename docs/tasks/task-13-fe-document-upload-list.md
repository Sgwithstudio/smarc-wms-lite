# Task 13: Frontend — Document Upload/List trong Order Detail

**Phase:** 3 — Documents & Comments
**Depends on:** Task 10 (Order Detail Page), Task 11 (API Documents)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 4 (Documents)
- `docs/API_CONTRACTS.md` mục 5 (Meta — `document-types` để render dropdown loại chứng từ)

## Mục tiêu
Thêm khu vực chứng từ vào trang chi tiết đơn hàng để Kho đính kèm và Sales tra cứu.

## Việc cần làm
- [ ] Section "Chứng từ" trong Order Detail (từ Task 10): chọn loại chứng từ (dropdown từ `/meta/document-types`) + chọn file + nút upload, hiển thị progress bar
- [ ] List chứng từ đã upload: tên file, loại, người upload, thời gian, nút Download, nút Xoá (ẩn/hiện theo quyền — người upload hoặc Admin)
- [ ] Xử lý lỗi upload (sai định dạng/quá size) hiển thị rõ ràng, không crash trang

## Definition of Done
- Kho upload chứng từ thành công, Sales load lại trang thấy ngay và download được đúng file.
- Xoá chứng từ (nếu có quyền) cập nhật list ngay không cần reload.

## Ghi chú
- Đặt section này cùng layout với Task 10 và Task 14 trên cùng trang Order Detail — thống nhất dùng dạng tab hoặc accordion để tránh trang quá dài.
