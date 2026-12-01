# T-EN05: Render tập 1 bản v4 ("The Ponzi Scheme Before Ponzi")

- **Chủ:** Antigravity.
- **Giao:** 01/12/2026, theo lệnh anh Tuấn: từ nay việc render do Antigravity làm.
- **Nhánh:** `task/T-EN05-render-ep01-v4`. Không commit media.
- **Trần chi phí:** 0đ. Không gọi dịch vụ trả phí, không tạo ảnh hoặc video AI.
  - **Không chạy `scripts/elevenlabs_narrate.py --go`** (tốn credit). Không đọc, không sửa `.env`.
  - Giọng của v4 là Kokoro `af_heart` hiện có trong `public/en-ep01/vo/`. Không đọc lại giọng.

## Bối cảnh

- Bản v3 được `cut-reviewer` chấm 0 P0, 1 P1, 10 P2 (`docs/reviews/T-EN04-ep01-v3-cut-review.md`).
- P1 là màn kết đứng yên khoảng 5,84 s. Lỗi này **đã sửa trong code**: thêm gạch đỏ dưới "Snake Oil" ở chữ "snake" (`EpEndCard`, prop `tSnake`), nhưng chưa render.
- Không sửa code dựng trong task này. Thấy lỗi thì ghi vào báo cáo.

## Việc

1. Cài và kiểm code:
   - `npm install`
   - `npx tsc --noEmit -p .`
   - `npx remotion compositions src/index.ts`
   - Nếu ffmpeg báo `permission denied`: `chmod +x node_modules/@remotion/compositor-darwin-arm64/{ffmpeg,ffprobe}`
2. Kiểm media có đủ không: `public/en-ep01/vo/` phải có `timing.json` và 111 file `S*.wav` (115 mục tính cả `narration*`, `timing.json`). Thiếu thì dừng, báo anh Tuấn tải lại từ Google Drive, thư mục `Youtube Chanel En/public/en-ep01/vo/`.
3. Soát nhanh trước khi render cả tập:
   - `node scripts/en_stills.mjs EN-EP01-Miller out/en-ep01/stills-v4 0.25 every:6`
   - `python3 scripts/en_sheet.py out/en-ep01/stills-v4 out/en-ep01/sheet-v4`
   - Xem contact sheet, chú ý 60 giây cuối.
4. Render rồi chuẩn hóa âm lượng theo đúng lệnh trong `README.md`, mục "Việc tiếp cho Antigravity: render v4". Kết quả cần có:
   - `out/en-ep01/en-ep01-v4.mp4`
   - `out/en-ep01/en-ep01-v4-phone.mp4` (dưới 30 MB)
5. Tự đo kỹ thuật (đây chưa phải nghiệm thu):
   - `ffprobe`: 1920×1080, 30 fps, khoảng 14:24.
   - Âm lượng khoảng −14 LUFS, đỉnh ≤ −1 dBTP.
6. Ghi báo cáo `docs/reports/T-EN05-antigravity-report.md` theo mẫu `docs/templates/report.md` (tối đa 40 dòng, không dán log). Ghi đường dẫn contact sheet `out/en-ep01/sheet-v4-*.jpg`.
7. Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN05, chờ Claude", commit + push (không media).

## Sau task

- Claude Code gửi `cut-reviewer` soát bản v4. Đạt khi còn 0 P0 và 0 P1.
- Sau đó anh Tuấn xem (cổng duyệt).
