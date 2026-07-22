# Task 24: CI/CD GitHub Actions tự động build & deploy

**Phase:** 6 — Mở rộng (chưa ưu tiên)
**Depends on:** Task 18 (Docker Compose Production), Task 19 (server + Cloudflare Tunnel đã chạy)
**Trạng thái:** ⬜ Chưa làm (làm sau, không ưu tiên)

## Đọc trước khi bắt đầu
- `docs/GIT_WORKFLOW.md` (mô hình nhánh `main`/`develop`)
- `docs/DEPLOYMENT.md` mục 7 (Cập nhật version mới / redeploy thủ công — để biết quy trình cần tự động hoá)

## Mục tiêu
Tự động build/test khi có Pull Request, và tự động deploy lên server khi merge vào `main`.

## Việc cần làm
- [ ] `.github/workflows/ci.yml`: chạy lint + build cho cả `backend/` và `frontend/` khi có PR vào `develop`/`main`
- [ ] `.github/workflows/deploy.yml`: khi push/merge vào `main` → SSH vào server, chạy `git pull` + `docker compose up -d --build` + `prisma migrate deploy` (dùng GitHub Secrets cho SSH key/host)

## Definition of Done
- Mở PR → CI tự chạy, báo pass/fail rõ ràng trên GitHub.
- Merge vào `main` → server tự động cập nhật code mới trong vài phút, không cần SSH tay.

## Ghi chú
- Chưa ưu tiên — chỉ làm khi quy trình deploy thủ công (`DEPLOYMENT.md` mục 7) đã chạy ổn định và cần tần suất release cao hơn.
