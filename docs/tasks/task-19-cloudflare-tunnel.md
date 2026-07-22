# Task 19: Cloudflare Tunnel Setup

**Phase:** 5 — Deploy & Vận hành
**Depends on:** Task 18 (Docker Compose Production chạy ổn ở local), có server Ubuntu thật
**Trạng thái:** ⬜ Chưa làm (hoãn tới khi có server — theo yêu cầu người dùng)

## Đọc trước khi bắt đầu
- `docs/DEPLOYMENT.md` mục 4 (Cài Cloudflare Tunnel) — đọc kỹ cả Cách A và Cách B, chọn 1 cách trước khi làm

## Mục tiêu
Expose hệ thống ra domain `smarc-wms.cloud` qua Cloudflare Tunnel, không cần mở port trên server.

## Việc cần làm
- [ ] Chuẩn bị server Ubuntu (`docs/DEPLOYMENT.md` mục 1-3): cài Docker, clone repo, `docker compose up -d`
- [ ] Chọn Cách A (cloudflared chạy trên host qua systemd) hoặc Cách B (cloudflared là 1 service trong compose) — làm theo đúng bước trong `DEPLOYMENT.md` mục 4
- [ ] Trỏ DNS `smarc-wms.cloud` vào tunnel
- [ ] Nếu chọn Cách B: thêm biến `CLOUDFLARE_TUNNEL_TOKEN` vào `docker/.env`, uncomment service `cloudflared` trong `docker/docker-compose.yml`

## Definition of Done
- Truy cập `https://smarc-wms.cloud` từ Internet thấy đúng app, chứng chỉ SSL hợp lệ (do Cloudflare cấp).
- Restart server → tunnel tự chạy lại (kiểm tra bằng `systemctl status cloudflared` hoặc `docker compose ps`).

## Ghi chú
- **Task này chỉ thực hiện khi đã có server Ubuntu thật** — theo yêu cầu, phần server sẽ làm sau khi code local hoàn chỉnh (Phase 1-4 xong).
