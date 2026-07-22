# Task 18: Docker Compose Production

**Phase:** 5 — Deploy & Vận hành
**Depends on:** Task 17 (Dockerize Backend & Frontend)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- File có sẵn: `docker/docker-compose.yml` (skeleton), `docker/.env.example`
- `docs/DEPLOYMENT.md` mục 3 (Build & chạy stack)

## Mục tiêu
Ghép toàn bộ hệ thống (Postgres + Backend + Frontend/Nginx) chạy bằng 1 lệnh `docker compose up`.

## Việc cần làm
- [ ] Hoàn thiện `docker/docker-compose.yml` (đã có skeleton — kiểm tra lại tên service, network, volume cho đúng với Dockerfile ở Task 17)
- [ ] Volume: `./data/postgres` cho DB, `./data/uploads` map vào `backend/uploads` trong container
- [ ] Healthcheck cho từng service (đã có mẫu trong skeleton — điều chỉnh nếu endpoint health khác)
- [ ] Đảm bảo migration Prisma chạy tự động khi container backend start lần đầu (entrypoint script hoặc chạy thủ công lệnh trong `docs/DEPLOYMENT.md` mục 3)
- [ ] Cập nhật `docker/.env.example` nếu có biến mới phát sinh trong quá trình làm

## Definition of Done
- `docker compose up -d --build` chạy toàn bộ stack thành công trên máy local.
- Truy cập `http://localhost` (hoặc port khai báo trong `.env`) thấy app hoạt động đầy đủ: login, tạo đơn, upload chứng từ.
- `docker compose ps` tất cả service ở trạng thái `healthy`.

## Ghi chú
- Task này test ở máy dev trước — chưa cần server Ubuntu thật (đó là Task 19-20, làm sau khi có server).
