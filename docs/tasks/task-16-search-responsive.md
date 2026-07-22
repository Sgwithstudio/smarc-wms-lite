# Task 16: Cải thiện tìm kiếm & Responsive

**Phase:** 4 — UX & Tra cứu
**Depends on:** Task 8 (Order List), Task 10 (Order Detail)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/API_CONTRACTS.md` mục 3 (`GET /orders` — param `keyword`)

## Mục tiêu
Cải thiện trải nghiệm tìm kiếm đơn hàng và đảm bảo dùng tốt trên điện thoại (Kho thường dùng điện thoại khi giao hàng).

## Việc cần làm
- [ ] Search theo `orderCode`/`customerName` với debounce input (300-500ms) trên Order List (Task 8)
- [ ] Rà soát responsive toàn bộ layout: sidebar collapse trên mobile, table Order List chuyển dạng card trên màn nhỏ nếu cần
- [ ] Đảm bảo Order Detail (Task 10) — khu vực đổi trạng thái và upload chứng từ dùng tốt trên mobile (nút bấm đủ lớn, upload từ camera/thư viện ảnh hoạt động)

## Definition of Done
- Test trên viewport mobile (DevTools hoặc điện thoại thật): đổi trạng thái, upload ảnh chứng từ, search đều dùng được thuận tiện.
- Không có lỗi layout vỡ ở các breakpoint chính (mobile, tablet, desktop).

## Ghi chú
- Đây là task polish UX, không thêm API mới — chỉ chỉnh sửa các component đã có từ Task 8/10.
