# T-EN32a: tập 2 v4, đọc lại mở đầu, sửa nhóm miễn phí, dựng 60 giây đầu (B6a)

- **Chủ:** Antigravity · **Giao:** 06/12/2026 bởi Claude Code · **Bước:** B3 (đọc lại) → B5/B6a trong `docs/WORKFLOW.md`
- **Trần chi phí:** **1.500đ nov.ai**. Anh Tuấn đã duyệt ngày 06/12 cho khoảng 1.310đ.
  - Được chạy `--go` **một lần**, chỉ cho mở đầu mới.
  - Câu cũ nằm trong cache (`public/en-ep02/vo/.novai-cache/`), không bị tính tiền lại.
  - Nếu `--check` báo sẽ vượt 1.500đ thì **dừng**, ghi vào "Cần Claude quyết".
  - Không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Quyết định: `docs/reviews/T-EN31-ep02-audit-review.md`.
- Đề xuất chi tiết, mốc giây v3: `docs/reports/T-EN31-antigravity-report.md`.
- Hồ sơ: `research/en-01/ep02-snake-oil/script-en.md`, `fact-check.md`.
- Code: `src/episodes/EnEp02SnakeOil.tsx` (hoặc file tập 2 tương ứng), `src/en-fx/` (`SKILL.md` mục 4).
- Giọng: `scripts/novai_narrate.py`, chạy bằng `~/.kokoro-venv/bin/python -I`.

## Việc

1. **Kịch bản:** thay mở đầu bằng **phương án 2** trong báo cáo T-EN31, đúng nguyên văn.
   - S05–S06 gộp thành một câu. Đánh số lại sao cho code cảnh vẫn khớp, ghi rõ cách làm vào báo cáo.
   - Giữ S07 "Everything except snake."
   - Chạy lại `scripts/script_to_voice.py` và `voice_lint --chi-30s`, phải ra 0 LỖI.
2. **Đọc lại:**
   - Chạy `novai_narrate.py --check` để xem số dư.
   - Chạy `novai_narrate.py research/en-01/ep02-snake-oil/script-en.md public/en-ep02/vo --go --force`.
   - Ghi số tiền đã trừ (số dư trước và sau) vào báo cáo.
   - Kiểm `timing.json` mới: các câu từ S09 trở đi chỉ được dịch thời gian, không đổi lời.
3. **Dựng lại 8 cảnh mở đầu** theo lời mới. Mục tiêu: ít nhất 6 lần đổi cảnh trong 30 giây đầu, không cảnh nào dài quá 4 giây ở 16 giây đầu.
4. **Nhóm 1, sửa miễn phí:** làm đủ 6 dòng trong bảng "Nhóm 1" của báo cáo T-EN31.
   - Gồm: 4 khung đen, tách cảnh 28,6 s, các trang `gaf4/5/6`, trang sát 20 s, ảnh tĩnh trên 7 s, 2 lỗi P2 cũ của T-EN23 (S84).
   - Ảnh tĩnh trên 3,5 s: tối đa 6 cảnh đánh `GIỮ`, mỗi cảnh có lý do ghi trong `shotlist.md`.
5. **Cắt gọn đoạn kết `9:25–10:23` (theo mốc v3):** chỉ bỏ nguyên câu, ở ranh giới câu, không đọc lại.
   - Giữ câu hỏi người xem và lời giới thiệu tập sau.
   - Ghi câu nào bị bỏ vào báo cáo và vào `script-en.md` (đánh dấu `[CẮT v4]` hoặc xóa, ghi rõ).
   - Cập nhật `publish.md` nếu mốc chương đổi.
6. **Thumbnail V1:** tăng tương phản và độ sáng mặt Clark Stanley để ở 320×180 vẫn nhận ra mặt. Render lại `out/brand/Thumb-EP02-V1.png` và ảnh so sánh.
7. **Dựng 60 giây đầu (B6a):** `out/en-ep02/en-ep02-v4-first60.mp4` (1080p, có tiếng) và tờ khung 1 s/khung `out/en-ep02/sheet-v4-first60.jpg`. Đo nhịp cảnh 30 s đầu bằng `ffmpeg` scene detect.
   - **Chưa render cả tập**: Claude soát 60 s đầu xong mới giao T-EN32b.

## Đầu ra (bắt buộc đủ)

- `script-en.md`, `voice.txt`, `public/en-ep02/vo/` mới, code.
- `en-ep02-v4-first60.mp4`, tờ khung, `Thumb-EP02-V1.png`, `Thumb-EP02-V-compare.jpg`.
- Báo cáo `docs/reports/T-EN32a-antigravity-report.md`: tiền đã chi, `voice_lint`, số lần đổi cảnh 30 s đầu, bảng 6 dòng nhóm 1 (đã sửa thế nào), câu đã cắt ở đoạn kết, độ dài tập ước tính.

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` đủ.
- [ ] `voice_lint --chi-30s`: 0 LỖI.
- [ ] Nghe lại 60 s đầu: không hụt, không đè tiếng, hình khớp lời.
- [ ] Tập 1 không bị đổi (zero-diff 5 khung như T-EN28).
- [ ] Chi ≤ 1.500đ.

## Không làm

- Không đổi dữ kiện, không thêm câu mới ngoài phương án 2. Không render cả tập.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN32a, chờ Claude", rồi commit + push (không media). Push bị chặn thì ghi vào báo cáo, Claude push hộ.
