# T-EN22: sửa 2 lỗi P1 còn lại, dựng v3 (tập 02)

- **Chủ:** Antigravity · **Giao:** 04/12/2026 bởi Claude Code · **Bước:** B8 trong `docs/WORKFLOW.md`
- **Thứ tự:** làm **trước T-EN20** (tập 2 cần xong để đăng 12–13/12).
- **Trần chi phí:** 0đ. Không đọc lại giọng, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Review: `docs/reviews/T-EN21-ep02-v2-cut-review.md` và ảnh `docs/reviews/img/T-EN21-ep02-v2/`.
- Code: `src/episodes/EnEp02SnakeOil.tsx`, `src/en-fx/`.

## Việc

1. **P1 S15 (1:36):** `cue("S15","The")` đang rơi vào "the Hopi" (96,55 s). Sửa thành `cue("S15", "The", 1) - 0.15` (khoảng 98,63 s; kiểm lại trong `timing.json`). Highlight "Moki" đặt ở `t("S15") + 0.3`. Kết quả cần đạt: trang `p26` hiện, có highlight Moki, rồi mới cắt sang `PullQuote` đúng lúc lời đọc tới câu trích.
2. **P1 S84 (10:24–10:30):** màn "NEXT TIME" đứng yên 5,6 s. Sửa như sau:
   - Ở chữ "Miller's" (627,82 s), đưa vào một thumb nhỏ mẩu báo "520 per cent" của tập 1 (dùng lại ảnh ở S82, không dùng chữ suông).
   - Ảnh Ponzi vẫn hiện ở chữ "Ponzi".
   - Thêm đẩy chậm 1,00→1,03 cho `EpEndCard` trong `src/en-fx`.
3. **P2 (làm luôn, đều nhỏ):**
   - S03: chọn đoạn khác trong `pan-american-expo-1901.mp4`, cách xa `from=32` (S24) và `from=89` (S81), có người và không trùng mặt tiền.
   - `PullQuote`: gói chữ cuối với dấu ” trong `nowrap` để dấu không rơi xuống dòng riêng.
   - S45: đổi chú thích thành "Stanley's own ad page (booklet), 1897".
   - Bản phone: đặt limiter ở −1,5 dBTP.
4. Render v3 (1080p + phone). Không đổi lời thì không cần sinh lại `.srt`.

## Đầu ra (bắt buộc đủ)

- `out/en-ep02/en-ep02-v3.mp4`, `out/en-ep02/en-ep02-v3-phone.mp4`.
- Contact sheet 1 s/khung các đoạn 0:14–0:20, 1:34–1:42 và 10:22–10:32: `out/en-ep02/sheet-v3-fix.jpg`.
- Báo cáo `docs/reports/T-EN22-antigravity-report.md`.

## Tự soát trước khi báo xong

- [ ] S15: highlight Moki nhìn thấy được; câu trích không gõ xong trước lời đọc.
- [ ] S84: không đoạn nào đứng yên quá 2 s.
- [ ] Đo LUFS: bản chính −14 ± 1 LUFS, đỉnh ≤ −1 dBTP; bản phone đỉnh ≤ −1,5 dBTP, 48 kHz.
- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có cả 2 tập.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN22, chờ Claude (soát nhanh v3)", commit + push (không media). Sau đó làm T-EN20.
