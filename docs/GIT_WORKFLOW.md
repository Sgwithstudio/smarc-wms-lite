# GIT_WORKFLOW.md — Quy tắc Git

## 1. Đặt tên & khởi tạo repo

- Tên project/repo đề xuất: **`smarc-wms-lite`**
- Remote: tạo repo private trên GitHub/GitLab, đặt tên `smarc-wms-lite`.

```bash
cd path/to/project
git init
git add .
git commit -m "chore: init project structure & docs"
git branch -M main
git remote add origin <URL_REPO_CUA_BAN>
git push -u origin main
```

## 2. Mô hình nhánh

- `main` — code luôn chạy được, dùng để deploy production. Chỉ merge qua Pull Request.
- `develop` — nhánh tích hợp các task đã xong, test trước khi merge vào `main`.
- `feature/task-XX-slug` — mỗi Task trong `TASKS.md` tương ứng 1 branch, tạo từ `develop`.

```bash
git checkout develop
git checkout -b feature/task-05-orders-create-list
# ... code, commit ...
git push -u origin feature/task-05-orders-create-list
# mở Pull Request vào develop
```

- `hotfix/xxx` — sửa lỗi khẩn cấp trên `main`, merge ngược lại cả `main` và `develop`.

## 3. Quy tắc commit (Conventional Commits)

```
<type>(<scope>): <mô tả ngắn>

[body nếu cần]
```

Type thường dùng: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`.

Ví dụ:
```
feat(orders): add PATCH /orders/:id/status with state machine validation
docs(tasks): mark task 5 as done
fix(auth): correct refresh token expiry check
```

## 4. Pull Request checklist

- [ ] Task tương ứng trong `TASKS.md` đã tick đủ checkbox con.
- [ ] Build/lint pass (`npm run build`, `npm run lint`).
- [ ] Không commit file `.env`, `node_modules`, `uploads/` thật (đã có trong `.gitignore`).
- [ ] Cập nhật `API_CONTRACTS.md` nếu có thay đổi endpoint.

## 5. Tag & Release

Khi deploy 1 version ổn định lên production:
```bash
git checkout main
git merge develop
git tag -a v0.1.0 -m "Phase 1-2: Foundation + Orders core"
git push origin main --tags
```

Dùng tag để dễ rollback khi cần (`git checkout v0.1.0`).
