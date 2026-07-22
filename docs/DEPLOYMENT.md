# DEPLOYMENT.md — Deploy Docker + Cloudflare Tunnel trên Ubuntu

Áp dụng khi Task 17-19 trong `TASKS.md` đã hoàn tất (có `docker/docker-compose.yml`, Dockerfile backend/frontend).

## 1. Chuẩn bị server Ubuntu

```bash
sudo apt update && sudo apt upgrade -y
# Cài Docker
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
newgrp docker
# Cài Docker Compose plugin (thường đã kèm theo docker mới)
docker compose version
```

## 2. Clone source & cấu hình môi trường

```bash
git clone <URL_REPO_smarc-wms-lite> /opt/smarc-wms-lite
cd /opt/smarc-wms-lite/docker
cp .env.example .env
nano .env   # điền DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET, v.v.
```

## 3. Build & chạy stack

```bash
cd /opt/smarc-wms-lite/docker
docker compose up -d --build
docker compose ps          # kiểm tra tất cả service healthy
docker compose logs -f backend   # xem log nếu lỗi
```

Chạy migration Prisma lần đầu (nếu chưa auto-run trong entrypoint):
```bash
docker compose exec backend npx prisma migrate deploy
docker compose exec backend npx prisma db seed
```

Kiểm tra app chạy nội bộ: `curl http://localhost:PORT_NGINX` (theo `docker-compose.yml`, mặc định gợi ý port `80`).

## 4. Cài Cloudflare Tunnel (cloudflared)

### Cách A — chạy `cloudflared` như service trên host (khuyến nghị, đơn giản)

```bash
# Cài cloudflared
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared.deb

# Đăng nhập Cloudflare (mở link trong output bằng browser để authorize)
cloudflared tunnel login

# Tạo tunnel
cloudflared tunnel create smarc-wms

# Ghi lại Tunnel UUID được in ra, tạo file config
sudo mkdir -p /etc/cloudflared
sudo nano /etc/cloudflared/config.yml
```

Nội dung `/etc/cloudflared/config.yml`:
```yaml
tunnel: <TUNNEL_UUID>
credentials-file: /root/.cloudflared/<TUNNEL_UUID>.json

ingress:
  - hostname: smarc-wms.cloud
    service: http://localhost:80   # port Nginx expose ra host trong docker-compose
  - service: http_status:404
```

Trỏ DNS domain vào tunnel (Cloudflare tự tạo CNAME):
```bash
cloudflared tunnel route dns smarc-wms smarc-wms.cloud
```

Chạy tunnel như systemd service để tự khởi động lại & chạy 24/7:
```bash
sudo cloudflared service install
sudo systemctl enable --now cloudflared
sudo systemctl status cloudflared
```

### Cách B — chạy `cloudflared` như container trong `docker-compose.yml`

Thêm service (đã có sẵn token tunnel tạo từ Cloudflare Zero Trust Dashboard → Networks → Tunnels → Create a tunnel → Docker):
```yaml
services:
  cloudflared:
    image: cloudflare/cloudflared:latest
    restart: unless-stopped
    command: tunnel run
    environment:
      - TUNNEL_TOKEN=${CLOUDFLARE_TUNNEL_TOKEN}
    depends_on:
      - frontend
```
Cấu hình public hostname `smarc-wms.cloud` → `http://frontend:80` trong Cloudflare Dashboard (Zero Trust → Tunnels → chọn tunnel → Public Hostname).

> Chọn 1 trong 2 cách. Cách A dễ debug bằng `systemctl`/`journalctl`; Cách B gọn vì tất cả trong compose, không cần cài gì thêm trên host.

## 5. Kiểm tra sau khi deploy

- Truy cập `https://smarc-wms.cloud` từ máy khác/Internet → phải load được trang login.
- Kiểm tra SSL tự động do Cloudflare cấp (khoá xanh trên browser).
- `docker compose logs -f` không có lỗi lặp lại.

## 6. Vận hành 24/7

- `restart: unless-stopped` cho tất cả service trong `docker-compose.yml` để tự khởi động lại khi server reboot hoặc container crash.
- Cron backup định kỳ theo Task 20 (`TASKS.md`) — đề xuất chạy 1 lần/ngày lúc ít traffic (VD 2h sáng):
```bash
crontab -e
# thêm dòng:
0 2 * * * /opt/smarc-wms-lite/scripts/backup.sh >> /var/log/smarc-backup.log 2>&1
```
- Theo dõi dung lượng disk `uploads/` volume định kỳ (chứng từ tích lũy theo thời gian).

## 7. Cập nhật version mới (redeploy)

```bash
cd /opt/smarc-wms-lite
git pull origin main
cd docker
docker compose up -d --build
docker compose exec backend npx prisma migrate deploy
```
