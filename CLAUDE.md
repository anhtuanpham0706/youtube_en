# Bắt buộc mỗi session mới

Đọc `AGENTS.md`, rồi `README.md` (trạng thái tập và việc đang dở).

# Khi chạy trong Claude Code

- Render cả tập do **Antigravity** làm. Claude Code chỉ render still/contact sheet nhỏ để kiểm code, trừ khi anh Tuấn bảo khác.
- Bản dựng qua subagent `cut-reviewer`, dữ kiện qua `fact-checker`. Chỉ đưa đường dẫn và tiêu chí.
- Không đọc/sửa `.env`. Không commit media. Không commit nếu anh Tuấn chưa bảo.
- Kiểm code: `npx tsc --noEmit -p .` và `npx remotion compositions src/index.ts`.
- Trả lời anh Tuấn bằng tiếng Việt.
