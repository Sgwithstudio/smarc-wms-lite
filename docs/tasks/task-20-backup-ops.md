# Task 20: Backup & Vận hành

**Phase:** 5 — Deploy & Vận hành
**Depends on:** Task 18 (Docker Compose Production), server thật (Task 19)
**Trạng thái:** ⬜ Chưa làm (hoãn tới khi có server)

## Đọc trước khi bắt đầu
- `docs/DEPLOYMENT.md` mục 6 (Vận hành 24/7)

## Mục tiêu
Đảm bảo dữ liệu (DB + chứng từ) được backup định kỳ, có tài liệu vận hành ngắn cho người không phải dev.

## Việc cần làm
- [ ] Viết `scripts/backup.sh`: `pg_dump` DB ra file `.sql.gz` theo ngày + copy/tar thư mục `uploads/` (hoặc `data/uploads`), lưu ra ngoài container (VD `/opt/backups/`)
- [ ] Cấu hình cron chạy `scripts/backup.sh` định kỳ (đề xuất 1 lần/ngày, giờ ít traffic)
- [ ] Viết `docs/RUNBOOK.md`: cách restart stack, xem log (`docker compose logs -f <service>`), cách restore từ backup
- [ ] Test thử 1 lần restore từ file backup trên môi trường test — xác nhận dữ liệu khôi phục đúng

## Definition of Done
- Backup chạy tự động qua cron, tạo đúng file backup hàng ngày.
- Restore thử nghiệm thành công, dữ liệu khớp với trước khi backup.
- `docs/RUNBOOK.md` đủ rõ để người không phải dev có thể restart hệ thống khi cần.

## Ghi chú
- **Task này chỉ thực hiện khi đã có server Ubuntu thật.**
