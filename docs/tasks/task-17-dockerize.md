# Task 17: Dockerize Backend & Frontend

**Phase:** 5 — Deploy & Vận hành
**Depends on:** Toàn bộ Phase 1-4 code đã chạy ổn định ở local (không dùng Docker)
**Trạng thái:** ⬜ Chưa làm

## Đọc trước khi bắt đầu
- `docs/ARCHITECTURE.md` mục 3 (Kiến trúc tổng thể), mục 6-7 (Cấu trúc thư mục)
- `docs/DEPLOYMENT.md` (toàn bộ, để hiểu bối cảnh sẽ dùng image này ở đâu)
- File có sẵn: `docker/nginx.conf`, `docker/docker-compose.yml` (skeleton), `docker/.env.example`

## Mục tiêu
Đóng gói backend và frontend thành Docker image chạy production được, sẵn sàng ghép vào `docker-compose.yml`.

## Việc cần làm
- [ ] `backend/Dockerfile`: multi-stage build (stage build TypeScript → stage production chỉ chứa `dist` + `node_modules` production + Prisma client generated), expose port 3000
- [ ] `frontend/Dockerfile`: multi-stage (stage build Vite → stage copy `dist` vào image `nginx:alpine`, dùng `docker/nginx.conf` đã có sẵn)
- [ ] Đảm bảo backend đọc đúng biến env khi chạy trong container (không hardcode `localhost`)
- [ ] Test chạy từng container riêng lẻ (`docker run`) trước khi ghép compose ở Task 18

## Definition of Done
- `docker build` thành công cho cả 2 image, không lỗi.
- Chạy riêng lẻ từng container (nối tạm vào Postgres có sẵn hoặc container Postgres tạm) trả đúng response API và load được frontend.

## Ghi chú
- Không cần sửa `docker/nginx.conf` nếu đã đúng cấu trúc — chỉ sửa nếu route/API prefix có thay đổi so với thiết kế ban đầu.
