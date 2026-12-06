# T-EN32c: tập 2 v5, sửa 5 P1 và 6 P2 sau cut-review v4

- **Chủ:** Antigravity · **Giao:** 06/12/2026 bởi Claude Code · **Bước:** B7 (sửa) trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. **Không chạy `--go`, không đổi lời.** Không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Soát: `docs/reviews/T-EN32b-ep02-v4-cut-review.md`, ảnh minh họa trong `docs/reviews/img/T-EN32b-ep02-v4/`.
- Code tập 2, `public/en-ep02/marks.json`, `marks-spec.json`, `scripts/ocr_rects.py`, `research/en-01/ep02-snake-oil/` (`shotlist.md`, `publish.md`, `fact-check.md`, `ocr/`).

## Việc

### P1 (bắt buộc)

1. **Mark `nj_title` bị dời:**
   - Trả lại rect `[350, 326, 1635, 56]` (score 1.0) trong `public/en-ep02/marks.json`.
   - **Khóa** mark này để `ocr_rects.py` chạy lại không ghi đè, ví dụ cờ `locked: true` trong `marks-spec.json`. Ghi cách khóa vào báo cáo.
   - Kiểm lại cả 3 chỗ dùng mark: S06a (0:21,9–0:25,4), S63b (8:03–8:06), S71a (8:45,8–8:47,7).
2. **S71b, nguồn câu trích (8:47,7):** đổi `source` thành `Federal charge, as summarized in N.J. 4944 (1917)`. Rà mọi `DualQuote` và `ExcerptPopout` của tập: câu nào là lời tóm tắt chứ không phải nguyên văn thì dòng nguồn phải nói rõ là tóm tắt.
3. **S49 `gaf6_void` (5:56,5–6:04,5):**
   - Nới vùng mark để không mất chữ "Contract is" và "by".
   - Thêm popout thứ hai `gaf6_restrict` tại `cue("S49","restricting")`.
4. **S71b, khoảng trống hình 527,7–533,6 s:** đặt `S71B_Q = cue("S71","said") - 0.15` và thêm clash cho chữ "remedy".
5. **S61, khoảng trống hình 458,0–463,5 s:** `top.at = cue("S61","Supreme") - t("S61")`.

### P2 (Claude đã chốt cách sửa)

6. **S18b:** bỏ thẻ "CHICAGO · 1893" trên phim Buffalo 1901. Giữ chú thích "Buffalo, 1901 (illustrative)".
7. **S41:** ẩn phụ đề lúc tấm in có chú thích, hoặc dời tấm in lên. Bỏ khoảng giấy trắng nửa phải bằng cách thu khung hoặc đặt tấm in lên `Desk`.
8. **S38:** thêm `SourceTag` cho tấm in nhãn chai.
9. **S51:** highlight đúng câu "South Sea Bubble" trong `ocr/great-american-fraud-1906.txt`. Nếu trang ảnh không có câu đó thì bỏ highlight, chỉ hiện trang, và ghi vào báo cáo.
10. **Tranh Puck dùng 3 lần (S21, S43, S80):** giữ ở S21 và S80, thay S43 bằng một tư liệu khác đã có trong `public/en-ep02/raw/`. Không có tư liệu hợp thì giữ nguyên và ghi vào báo cáo.
11. **Tên chương 5:30:** sửa `publish.md` theo thẻ trên hình, thành "The Man Who Opened the Bottle".

### Render và soát

12. Render v5 (1080p + phone), tờ khung toàn tập, và tờ khung điểm ở các mốc 0:21–0:26, 5:55–6:05, 7:38–7:47, 8:03–8:06, 8:41–8:59 cùng các chỗ P2.
13. Chạy `node ~/Downloads/youtube-machine/tools/soat.mjs out/en-ep02/en-ep02-v5.mp4 --ra out/en-ep02/soat-v5 --loai dai`.

## Đầu ra (bắt buộc đủ)

- Code, `marks.json`, `marks-spec.json`, `publish.md`, `shotlist.md`.
- `out/en-ep02/en-ep02-v5.mp4`, `en-ep02-v5-phone.mp4`, `sheet-v5-*.jpg`, `sheet-v5-fix.jpg`, `soat-v5/`.
- Báo cáo `docs/reports/T-EN32c-antigravity-report.md`: sửa từng mục 1–11 thế nào, kèm mốc giây v5.

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` đủ.
- [ ] `soat.mjs` 0 lỗi; khoảng −14 LUFS.
- [ ] Không có khoảng > 5 s nào mà hình không có sự kiện (đo ở các cảnh đã sửa).
- [ ] `.srt` không đổi (lời không đổi). Mốc chương khớp v5.
- [ ] Zero-diff 5 khung tập 1.

## Không làm

- Không đổi lời, không đọc lại, không sửa dữ kiện.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN32c, chờ Claude", rồi commit + push (không media). Push bị chặn thì ghi vào báo cáo.
