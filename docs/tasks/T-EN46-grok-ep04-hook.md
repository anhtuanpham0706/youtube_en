# T-EN46: tập 4, dựng 60 giây đầu (B6a, tách từ Phần B của T-EN45)

- **Chủ:** Grok (qua `cursor-agent`) · **Giao:** 11/12/2026 bởi Claude Code
- **Trần chi phí:** 0đ. Không `--go`, không ảnh/video AI, không tải thêm gì. Không đọc/sửa `.env`. Không git commit/push, không xóa file (Claude làm).

## Đầu vào

- Luật nội dung, đầu ra và danh sách tự soát: **Phần B và "Tự soát" của `docs/tasks/T-EN45-antigravity-ep04-hook.md`** (cảnh 1–13, S01–S13).
- `research/en-01/ep04-sears-homes/`: `shotlist.md`, `script-en.md`, `sources.md`, `manifest.json`. Giờ từng chữ: `public/en-ep04-sears/vo/timing.json`.
- Mẫu: `src/episodes/EnEp03Brinkley.tsx` (chỉ đọc vài cảnh đầu + khung chính), skill `.agents/skills/style-archival-crowd-doc/SKILL.md`, `src/en-fx/` (chỉ mở component dùng). Mục 2e `docs/WORKFLOW.md`.
- Ảnh/phim cảnh 1–13 đã đủ trong `public/en-ep04-sears/`.

## Làm theo thứ tự

1. Quyền ảnh/phim dùng trong cảnh 1–13: tra trong `manifest.json`/`sources.md`; tệp nào không có thì ghi "chưa kiểm" vào báo cáo, không đoán.
2. Viết `src/en-fx/HouseKey.tsx`, `src/episodes/EnEp04Sears.tsx`, đăng ký `Root.tsx`. Chỉ sửa thêm `src/en-fx/index.ts` nếu cần. `npx tsc --noEmit -p .` 0 lỗi.
3. Xuất khung 3 khung/câu, xem tờ khung bằng mắt, sửa.
4. Render hook và bản điện thoại, tờ 1 s/khung, `soat.mjs`.
5. Báo cáo `docs/reports/T-EN46-grok-report.md` (≤ 40 dòng). **Ghi báo cáo cả khi mới xong một phần.**

Lệnh nào bị từ chối hoặc sandbox chặn: không tìm cách lách, ghi nguyên lệnh và lỗi vào báo cáo rồi làm phần còn lại. Vướng ở render thì vẫn giao code + `tsc`.
