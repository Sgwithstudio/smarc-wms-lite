# API_CONTRACTS.md — Chuẩn giao tiếp Frontend ↔ Backend

Base URL: `/api/v1`
Format: JSON, `Content-Type: application/json` (trừ upload file dùng `multipart/form-data`)
Auth: Header `Authorization: Bearer <access_token>`

## Response envelope chuẩn

**Success:**
```json
{
  "success": true,
  "data": { },
  "meta": { "page": 1, "limit": 20, "total": 100 }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "ORDER_NOT_FOUND",
    "message": "Order not found"
  }
}
```

HTTP status codes: `200/201` thành công, `400` lỗi input, `401` chưa đăng nhập, `403` không đủ quyền, `404` không tồn tại, `409` conflict (VD chuyển trạng thái không hợp lệ), `500` lỗi server.

---

## 1. Auth

### `POST /api/v1/auth/login`
Request:
```json
{ "email": "sales1@company.com", "password": "123456" }
```
Response:
```json
{
  "success": true,
  "data": {
    "accessToken": "jwt...",
    "refreshToken": "jwt...",
    "user": { "id": "uuid", "fullName": "Nguyen Van A", "email": "...", "role": "SALES" }
  }
}
```

### `POST /api/v1/auth/refresh`
Request: `{ "refreshToken": "jwt..." }`
Response: `{ "data": { "accessToken": "jwt...", "refreshToken": "jwt..." } }`

### `GET /api/v1/auth/me`
Response: `{ "data": { "id", "fullName", "email", "role" } }`

---

## 2. Users (admin only)

| Method | Path | Quyền | Ghi chú |
|---|---|---|---|
| GET | `/users` | ADMIN | list, filter `?role=` |
| POST | `/users` | ADMIN | tạo user mới |
| PATCH | `/users/:id` | ADMIN | sửa role/is_active |
| DELETE | `/users/:id` | ADMIN | soft-delete (is_active=false) |

Body tạo user:
```json
{ "fullName": "string", "email": "string", "password": "string", "role": "SALES|WAREHOUSE|ADMIN" }
```

---

## 3. Orders

### `GET /api/v1/orders`
Query params: `?status=&salesId=&keyword=&page=1&limit=20&from=2026-01-01&to=2026-01-31`
Response `data`: array of Order summary:
```json
{
  "id": "uuid",
  "orderCode": "ORD-20260722-0001",
  "customerName": "Cty ABC",
  "status": "SHIPPING",
  "salesName": "Nguyen Van A",
  "createdAt": "2026-07-22T09:00:00Z",
  "updatedAt": "2026-07-22T10:00:00Z"
}
```

### `POST /api/v1/orders` (role: SALES, ADMIN)
Request:
```json
{
  "customerName": "Cty ABC",
  "customerContact": "0901xxxxxx - 123 Le Loi Q1",
  "shippingAddress": "123 Le Loi, Q1, TP.HCM",
  "note": "Giao trước 15h thứ 6",
  "items": [
    { "itemName": "Bơm ly tâm 5HP", "quantity": 2, "unit": "cái", "note": "" }
  ]
}
```
Response: Order detail (như GET detail) — status mặc định `NEW`.

### `GET /api/v1/orders/:id`
Response `data`:
```json
{
  "id": "uuid",
  "orderCode": "ORD-20260722-0001",
  "customerName": "Cty ABC",
  "customerContact": "...",
  "shippingAddress": "...",
  "note": "...",
  "status": "SHIPPING",
  "sales": { "id": "uuid", "fullName": "Nguyen Van A" },
  "items": [ { "id": "uuid", "itemName": "...", "quantity": 2, "unit": "cái" } ],
  "documents": [ { "id": "uuid", "docType": "PACKING_LIST", "fileName": "...", "url": "/api/v1/documents/uuid/download" } ],
  "timeline": [
    { "id": "uuid", "status": "SENT_TO_WAREHOUSE", "note": "", "updatedBy": "Le Thi Kho", "createdAt": "..." }
  ],
  "createdAt": "...",
  "updatedAt": "..."
}
```

### `PATCH /api/v1/orders/:id` (role: SALES chủ đơn, ADMIN)
Sửa thông tin cơ bản khi đơn chưa `SHIPPING`. Body: các field như POST (partial).

### `PATCH /api/v1/orders/:id/status` (role: WAREHOUSE, ADMIN; SALES chỉ được set `CANCELLED`/`COMPLETED`)
Request:
```json
{ "status": "PREPARING", "note": "Đang soạn hàng, dự kiến xong 14h" }
```
Response: Order detail đã cập nhật + timeline mới.
Lỗi `409 INVALID_STATUS_TRANSITION` nếu chuyển trạng thái không hợp lệ theo state machine (xem `ARCHITECTURE.md` mục 8).

### `POST /api/v1/orders/:id/comments`
Request: `{ "content": "Khách hỏi khi nào giao?" }`
Response: comment vừa tạo.

### `GET /api/v1/orders/:id/comments`
Response: array comment, sort theo `createdAt` tăng dần.

---

## 4. Documents (chứng từ)

### `POST /api/v1/orders/:orderId/documents` (role: WAREHOUSE, SALES, ADMIN)
Multipart form-data: field `file` (binary) + `docType` (string enum).
Response:
```json
{ "id": "uuid", "docType": "PACKING_LIST", "fileName": "packing-list.pdf", "fileSize": 20480, "url": "/api/v1/documents/uuid/download" }
```
Giới hạn: 10MB/file, cho phép `pdf, jpg, png, docx, xlsx`.

### `GET /api/v1/documents/:id/download`
Trả về file binary (stream), header `Content-Disposition: attachment`.

### `DELETE /api/v1/documents/:id` (role: ADMIN, người upload)

---

## 5. Meta (cho dynamic enum ở FE)

### `GET /api/v1/meta/order-statuses`
```json
{ "data": [ { "value": "NEW", "label": "Mới tạo" }, { "value": "SENT_TO_WAREHOUSE", "label": "Đã báo kho" }, ... ] }
```

### `GET /api/v1/meta/document-types`
```json
{ "data": [ { "value": "PACKING_LIST", "label": "Phiếu đóng gói" }, ... ] }
```

---

## 6. Validation error format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [ { "field": "customerName", "message": "customerName is required" } ]
  }
}
```

## 7. Versioning

Toàn bộ API tiền tố `/api/v1`. Khi có breaking change, tăng version (`/api/v2`) — không sửa đè v1 khi FE cũ còn dùng.
