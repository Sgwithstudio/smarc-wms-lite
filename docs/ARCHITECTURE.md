# ARCHITECTURE.md — Kiến trúc hệ thống

## 1. Bài toán & phạm vi

**Luồng nghiệp vụ hiện tại (đau điểm):**

```
Sales nhận đơn từ KH → báo kho qua Outlook (không format chuẩn)
   → Kho chuẩn bị hàng + chứng từ → Kho giao hàng
   → Kho cập nhật tiến độ cho Sales (thủ công, hay thiếu/trễ)
```

**Vấn đề:** không có format chuẩn, hay thiếu file chứng từ, Sales không biết đơn đang ở đâu.

**Phạm vi hệ thống (in-scope):**
- Tạo & quản lý **Đơn hàng (Order)** — Sales tạo, Kho xử lý.
- Đính kèm & lưu trữ **Chứng từ (Document)** theo từng đơn.
- **Timeline/trạng thái** đơn hàng để tra cứu tiến độ giao hàng.
- Phân quyền theo vai trò: `SALES`, `WAREHOUSE`, `ADMIN`.

**Ngoài phạm vi (out-of-scope, không làm):**
- Quản lý Product master data (danh mục sản phẩm).
- Quản lý Customer master data (CRM đầy đủ).
- Kế toán/hóa đơn điện tử, tồn kho, giá bán.

Toàn bộ dữ liệu sản phẩm/khách hàng trong đơn hàng là **free text** do Sales nhập, không ràng buộc với bảng danh mục nào.

---

## 2. Tech stack

| Layer | Lựa chọn | Lý do |
|---|---|---|
| Backend | **NestJS** (Node.js + TypeScript) | Kiến trúc module rõ ràng → dễ chia task độc lập, có DI, Swagger built-in, phù hợp team nhỏ maintain lâu dài |
| ORM/DB | **PostgreSQL + Prisma** | Schema rõ ràng, migration dễ, type-safe query |
| Auth | **JWT (access + refresh token)** qua `@nestjs/passport` | Đơn giản, stateless, dễ scale sau |
| Frontend | **React + Vite + TypeScript** | Nhanh, ecosystem lớn |
| UI | **TailwindCSS + shadcn/ui** | Tùy biến cao, đẹp, ít code CSS thủ công |
| Data fetching | **React Query (TanStack Query)** | Cache, refetch, đồng bộ trạng thái đơn hàng theo thời gian thực (polling) |
| File storage | **Local disk volume** qua `StorageService` interface (abstraction) | Đơn giản cho quy mô nội bộ; dễ đổi sang MinIO/S3 sau chỉ bằng cách đổi implementation |
| Reverse proxy | **Nginx** container | Serve frontend build tĩnh + proxy `/api/*` → backend container |
| Container | **Docker + Docker Compose** | Deploy 1 lệnh, đồng nhất môi trường |
| Public access | **Cloudflare Tunnel (cloudflared)** | Không cần mở port trên server Ubuntu, HTTPS tự động qua domain `smarc-wms.cloud` |

> **Nguyên tắc tùy biến cao:** mọi enum trạng thái, loại chứng từ, vai trò được định nghĩa tập trung trong backend (`constants`) và expose qua API `/meta/*` cho frontend đọc động — khi cần đổi/thêm trạng thái, chỉ sửa 1 nơi.

---

## 3. Kiến trúc tổng thể

```
                        ┌────────────────────────┐
                        │      Cloudflare        │
                        │  Tunnel (cloudflared)   │
                        └───────────┬────────────┘
                                    │ HTTPS
                         smarc-wms.cloud
                                    │
                        ┌───────────▼────────────┐
                        │   Nginx (container)    │
                        │  - serve frontend/dist  │
                        │  - proxy /api → backend │
                        └───────┬────────┬────────┘
                                │        │
                    static files│        │/api/*
                                │        ▼
                        ┌───────▼──┐ ┌───▼─────────────┐
                        │ Frontend │ │  Backend (NestJS)│
                        │ (build)  │ │  - Auth module   │
                        └──────────┘ │  - Orders module │
                                     │  - Documents mod. │
                                     │  - Timeline mod.  │
                                     └─────┬────────┬────┘
                                           │        │
                                   ┌───────▼──┐ ┌───▼─────────┐
                                   │PostgreSQL│ │ File volume  │
                                   │(container)│ │(uploads/)    │
                                   └──────────┘ └──────────────┘
```

Tất cả container chạy trong 1 `docker-compose.yml`, cùng 1 Docker network nội bộ. Chỉ Nginx expose port ra host, và `cloudflared` container trỏ vào Nginx (không expose port ra ngoài Internet trực tiếp).

---

## 4. Vai trò & phân quyền (RBAC)

| Vai trò | Quyền |
|---|---|
| `SALES` | Tạo đơn hàng, xem tất cả đơn hàng, xem timeline/chứng từ, comment, hủy đơn do mình tạo (khi chưa giao) |
| `WAREHOUSE` | Xem tất cả đơn hàng, cập nhật trạng thái, upload chứng từ, thêm ghi chú timeline |
| `ADMIN` | Toàn quyền + quản lý user (tạo/khóa account, đổi vai trò) |

Middleware `RolesGuard` (NestJS Guard) kiểm tra role trong JWT payload cho từng endpoint.

---

## 5. Domain model & DB schema

### 5.1 Enum

```ts
enum UserRole { SALES, WAREHOUSE, ADMIN }

enum OrderStatus {
  NEW,               // Sales vừa tạo, chưa báo kho
  SENT_TO_WAREHOUSE, // Đã báo kho
  PREPARING,         // Kho đang chuẩn bị hàng/chứng từ
  READY_TO_SHIP,     // Hàng + chứng từ đã sẵn sàng
  SHIPPING,          // Đang giao
  DELIVERED,         // Đã giao xong
  COMPLETED,         // Sales xác nhận hoàn tất (đối soát KH)
  CANCELLED
}

enum DocumentType { PACKING_LIST, INVOICE, DELIVERY_NOTE, CONTRACT, OTHER }
```

### 5.2 Bảng chính

**`users`**
| Cột | Kiểu | Ghi chú |
|---|---|---|
| id | uuid PK | |
| full_name | varchar | |
| email | varchar unique | |
| password_hash | varchar | |
| role | enum UserRole | |
| is_active | boolean | default true |
| created_at / updated_at | timestamp | |

**`orders`**
| Cột | Kiểu | Ghi chú |
|---|---|---|
| id | uuid PK | |
| order_code | varchar unique | sinh tự động, VD `ORD-20260722-0001` |
| customer_name | varchar | free text |
| customer_contact | varchar nullable | SĐT/địa chỉ, free text |
| sales_id | uuid FK → users.id | người tạo đơn |
| status | enum OrderStatus | default `NEW` |
| shipping_address | text nullable | |
| note | text nullable | ghi chú chung của Sales |
| created_at / updated_at | timestamp | |

**`order_items`** (chi tiết hàng hoá — free text, không liên kết product master)
| Cột | Kiểu | Ghi chú |
|---|---|---|
| id | uuid PK | |
| order_id | uuid FK → orders.id | |
| item_name | varchar | tên hàng hoá (free text) |
| quantity | numeric | |
| unit | varchar nullable | đơn vị tính |
| note | varchar nullable | |

**`order_documents`** (chứng từ)
| Cột | Kiểu | Ghi chú |
|---|---|---|
| id | uuid PK | |
| order_id | uuid FK → orders.id | |
| doc_type | enum DocumentType | |
| file_name | varchar | tên file gốc |
| file_path | varchar | đường dẫn lưu trên volume |
| file_size | int | bytes |
| mime_type | varchar | |
| uploaded_by | uuid FK → users.id | |
| created_at | timestamp | |

**`order_status_history`** (timeline tiến độ)
| Cột | Kiểu | Ghi chú |
|---|---|---|
| id | uuid PK | |
| order_id | uuid FK → orders.id | |
| status | enum OrderStatus | trạng thái mới |
| note | text nullable | ghi chú của người cập nhật (VD: "đã lên xe, dự kiến giao 15h") |
| updated_by | uuid FK → users.id | |
| created_at | timestamp | |

**`order_comments`** (trao đổi tự do giữa Sales ↔ Kho trên 1 đơn, không đổi trạng thái)
| Cột | Kiểu | Ghi chú |
|---|---|---|
| id | uuid PK | |
| order_id | uuid FK → orders.id | |
| user_id | uuid FK → users.id | |
| content | text | |
| created_at | timestamp | |

### 5.3 Quan hệ

```
users 1───n orders (sales_id)
orders 1───n order_items
orders 1───n order_documents
orders 1───n order_status_history
orders 1───n order_comments
```

---

## 6. Cấu trúc thư mục backend (NestJS)

```
backend/
├── src/
│   ├── auth/                # login, refresh token, guards, strategies
│   ├── users/                # CRUD user (admin only)
│   ├── orders/                # Order CRUD, status transition
│   ├── order-items/            # nested trong orders module
│   ├── documents/             # upload/download chứng từ
│   ├── common/                # decorators, filters, interceptors, pipes
│   ├── config/                # env config validation
│   ├── prisma/                # PrismaService, schema.prisma
│   └── main.ts
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── uploads/                    # volume mount điểm lưu file (gitignored)
├── Dockerfile
└── package.json
```

## 7. Cấu trúc thư mục frontend (React)

```
frontend/
├── src/
│   ├── api/                 # axios client + typed API functions theo API_CONTRACTS.md
│   ├── components/            # UI dùng chung (shadcn/ui wrappers)
│   ├── features/
│   │   ├── auth/
│   │   ├── orders/            # danh sách, tạo, chi tiết, timeline
│   │   └── documents/
│   ├── layouts/
│   ├── pages/
│   ├── hooks/
│   ├── stores/                 # auth state (zustand/context)
│   └── main.tsx
├── Dockerfile
└── package.json
```

## 8. Trạng thái đơn hàng — sơ đồ chuyển trạng thái (state machine)

```
NEW → SENT_TO_WAREHOUSE → PREPARING → READY_TO_SHIP → SHIPPING → DELIVERED → COMPLETED
  \                                                                    
   └──────────────────────→ CANCELLED (từ mọi trạng thái trừ COMPLETED)
```

Việc validate transition hợp lệ nằm ở `OrdersService` (backend), không cho FE tự quyết định — đảm bảo tính nhất quán khi tùy biến sau này.

## 9. Khả năng tùy biến cao (extensibility)

- **Enum trạng thái/loại chứng từ** tập trung 1 nơi, expose qua `GET /meta/order-statuses`, `GET /meta/document-types` → FE render dynamic, không hardcode.
- **StorageService interface** (`saveFile`, `getFileUrl`, `deleteFile`) → đổi Local disk sang S3/MinIO chỉ cần viết implementation mới, không đổi business logic.
- **Custom fields** cho `orders` có thể thêm bằng cột JSONB `metadata` nếu cần mở rộng nhanh mà không migration (đã đưa vào schema như optional field ở Task nâng cao).
- **Notification** (email/Zalo/Telegram khi đổi trạng thái) thiết kế qua `EventEmitter` trong NestJS — module mới chỉ cần subscribe event `order.status.changed`.
