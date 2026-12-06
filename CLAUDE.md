# Claude Code trong dự án này

Vai trò: **lên phương án và gác cổng**; Antigravity thực thi. Quy trình: `docs/WORKFLOW.md`.

## Mỗi phiên mới

Chỉ đọc `docs/STATE.md`, rồi đúng file mà dòng "Claude Code" trỏ tới. Đọc thêm file khác khi việc cần, không đọc sẵn.

## Luật

- Không render cả tập, không chạy lệnh dài. Việc máy chạy lâu thì viết task cho Antigravity (mẫu `docs/templates/task.md`), rồi tự giao bằng `~/.gemini/bin/agy -p ... --mode auto` chạy nền (`docs/WORKFLOW.md` mục 3).
- Ảnh: chỉ xem contact sheet thu nhỏ; khung đơn chỉ khi soi lỗi P0/P1.
- Bản dựng qua subagent `cut-reviewer`, dữ kiện qua `fact-checker`. Chỉ đưa đường dẫn và tiêu chí. Mỗi bản dựng/kịch bản gọi một lần.
- Kiểm code khi chính mình sửa code: `npx tsc --noEmit -p .` (thêm `npx remotion compositions src/index.ts` nếu đổi `Root.tsx`).
- Không đọc/sửa `.env`. Không commit media.
- Commit và push lên GitHub: tự quyết, không cần hỏi (anh Tuấn cho phép 01/12/2026). Vẫn hỏi trước việc tốn tiền (ElevenLabs `--go`) hoặc xóa dữ liệu.
- Kết thúc lượt: cập nhật STATE (dòng của mình và của Antigravity), commit + push.
- Trả lời anh Tuấn bằng tiếng Việt, ngắn: kết quả, việc của anh, một câu hỏi nếu cần.
