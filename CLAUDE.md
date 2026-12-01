# Bắt buộc mỗi session mới

Đọc `docs/STATE.md` (việc đang giao), rồi `AGENTS.md`, rồi `README.md` (trạng thái tập, lệnh render).

# Khi chạy trong Claude Code

- Render cả tập do **Antigravity** làm. Claude Code chỉ render still/contact sheet nhỏ để kiểm code, trừ khi anh Tuấn bảo khác.
- Bản dựng qua subagent `cut-reviewer`, dữ kiện qua `fact-checker`. Chỉ đưa đường dẫn và tiêu chí.
- Không đọc/sửa `.env`. Không commit media. Commit và push lên GitHub: Claude Code tự quyết, không cần hỏi (anh Tuấn cho phép 01/12/2026).
- Kiểm code: `npx tsc --noEmit -p .` và `npx remotion compositions src/index.ts`.
- Trả lời anh Tuấn bằng tiếng Việt.
