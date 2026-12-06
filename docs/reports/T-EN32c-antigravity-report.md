# Báo cáo T-EN32c (Antigravity)

- **Kết quả:** Xong — Sửa đủ 5 P1 + 6 P2 tập 2 v5, render 1080p + điện thoại, xuất tờ khung toàn tập + điểm, chạy `soat.mjs` (0 lỗi). Chi phí: **0đ** (không chạy `--go`, không đọc/sửa `.env`, không đổi lời/`.srt`).
- **Thời gian máy:** ~55 phút (render 1080p raw 43 phút 30 s; chuẩn hóa + phone + tờ khung + `soat.mjs` ~7 phút; kiểm stills + zero-diff ~4 phút).

## Các mục đã sửa (1–11, mốc giây v5)
1. **P1 `nj_title` (0:21,9–0:25,4 · 8:03,5–8:06,6 · 8:41,6–8:49,7):** trả `public/en-ep02/marks.json` về `[350, 326, 1635, 56]` (score 1.0). **Cách khóa:** thêm cờ `"locked": true` kèm `rects`/`box`/`score` vào `marks-spec.json` và cập nhật `scripts/ocr_rects.py` (nếu `locked: true` thì giữ nguyên `rects`/`box` trong spec hoặc giữ từ `out.json`, không ghi đè khi chạy lại; chạy kiểm: `marks 48 ok 48 locked 1 bad []`). Đã kiểm cả 3 cảnh S06a/S63b/S71a trên `sheet-v5-fix.jpg`.
2. **P1 nguồn S71b (8:49,7–9:00,0):** đổi `source` câu trên `DualQuote` thành `"Federal charge, as summarized in N.J. 4944 (1917)"`. Đã rà mọi `DualQuote` (2 cảnh: S61 đã ghi `"FDA Milestones, on..."`, S71b bottom là nguyên văn NJ 4944) và toàn bộ 18 `ExcerptPopout` (ảnh scan gốc trực tiếp, không có lời tóm tắt).
3. **P1 S49 `gaf6_void` + `gaf6_restrict` (5:55,7–6:04,5):** nới `gaf6_void` lấy trọn `"this Contract is void, if any law is enacted by your"` (`[1119, 2290, 1031, 46]`, `pad: 8`, hết mất chữ `"Contract is"`/`"by"` và không dính mép chữ `"that"`). Tách cảnh tại `cue("S49","restricting") - 0.12` (5:59,4), thêm `gaf6_restrict` (`"State restricting or prohibiting the manufacture or sale of proprietary medicines"`, `[589, 2328, 1559, 46]`) hiện tại `cue("S49","manufacture")` (6:01,3) → khoảng trống max 3,23 s.
4. **P1 S71b (8:49,7–9:00,0):** đặt `S71B_Q = cue("S71","said") - 0.15` (529,71 s; S71a thành 8,14 s, đã cập nhật `GIỮ #5` trong `shotlist.md`), thêm clash `{w: "remedy", at: cue("S71","remedy") - S71B_Q}` (8:53,0) → khoảng trống max S71a 3,24 s, S71b–S72 3,22 s.
5. **P1 S61 (7:38,0–7:46,8):** đổi `top.at = cue("S61","Supreme") - t("S61")` (2,75 s; ẩn phụ đề từ `Supreme`) → khoảng trống max 2,75 s.
6. **P2 S18b (1:56,9–2:02,5):** bỏ `DateTag` `"CHICAGO · 1893"` trên phim Buffalo 1901; giữ chú thích `"World's Fair crowd · Buffalo, 1901 (illustrative)"`.
7. **P2 S41 (4:43,6–4:49,7):** đổi `pa99` từ `Print` (bị caption 52 px kéo rộng tạo nửa phải trắng + đè phụ đề) sang `Clipping` cắt sát lề in trên `Desk kind="mat"` (`y={485}`, `width={470}`), gọn trên dải phụ đề, hết khoảng giấy trắng.
8. **P2 S38 (4:19,0–4:24,0):** thêm `BOTTLE.tag` vào `SourceTag` (`"${ADAMS}, p. 4 · ${BOTTLE.tag}"`).
9. **P2 S51 (6:09,5–6:14,7):** trang `gaf3` có câu `"South Sea Bubble"` (dòng L48–L49); dời `Clipping` `crop` xuống đoạn này (`[1100, 2120, 1140, 560]`) kèm 2 `Highlight` đúng nhịp lời nói (`gaf3_refuse` 6:10,2 · `gaf3_five` 6:12,8; max gap 2,57 s) trước khi cắt `PullQuote` `"South Sea Bubble"` ở 6:14,7 (không highlight trước lời).
10. **P2 S43b (5:16,1–5:18,9):** đã rà toàn bộ `public/en-ep02/raw/` — không có tư liệu khác về traveling medicine show (`pa01` là trang nhất bán hàng/tin tức, `fair/` là hội chợ Chicago, `book/` là sách Stanley); giữ tranh Puck và đổi hẳn khung cắt sang đám đông + thùng chai góc dưới phải (`focus(1240,1860,1120)→focus(1160,1740,980)`), khác hoàn toàn S21/S80.
11. **P2 chương 5:30:** sửa `research/en-01/ep02-snake-oil/publish.md` thành `5:30 The Man Who Opened the Bottle` (khớp thẻ chương 4 trên hình và 8 mốc chương v5).

## Đầu ra & Số đo
- **1080p (`out/en-ep02/en-ep02-v5.mp4`):** 1920×1080, 30 fps, **623,80 s (10:23,8)**, 812 MB · **−14,6 LUFS**, đỉnh **−1,4 dBTP**, LRA 2,4 LU, AAC 48 kHz.
- **Điện thoại (`out/en-ep02/en-ep02-v5-phone.mp4`):** 1280×720, 30 fps, **23 MB** (< 30 MB) · **−14,3 LUFS**, đỉnh **−1,7 dBTP**, LRA 2,5 LU, AAC 96k/48 kHz.
- **`soat.mjs` (`out/en-ep02/soat-v5/soat.md`):** khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, −14,6 LUFS, đỉnh −1,4 dBFS ("Máy không thấy lỗi nào.").

## Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| `tsc` & `remotion compositions` | Đạt | `npx tsc --noEmit -p .` 0 lỗi; đủ 25 composition (`EN-EP02-SnakeOil` 18.711 khung) |
| `soat.mjs` & âm lượng | Đạt | 0 lỗi kỹ thuật; −14,6 LUFS / −1,4 dBTP (1080p), −14,3 LUFS / −1,7 dBTP (phone 23 MB) |
| Khoảng trống hình các cảnh sửa | Đạt | Max gap: S06a 1,83 s · S49a 2,70 s · S49b 3,23 s · S51a 2,57 s · S61 2,75 s · S63b 2,28 s · S71a 3,24 s · S71b–S72 3,22 s (mọi cảnh ≤ 3,24 s < 5 s) |
| `.srt` & mốc chương | Đạt | `out/en-ep02/en-ep02.srt` giữ nguyên; 8 mốc chương `publish.md` khớp v5 |
| Zero-diff 5 khung tập 1 | Đạt | Không sửa `src/en-fx/` hay `EnEp01*`; 5 khung 1200/4800/10500/18000/22400 so `en-ep01-v5c.mp4` MAE 1,09%–3,03% (nhiễu nén + grain) |

## Contact sheet cho Claude
- Toàn tập (6 s/khung, 1560×876): `out/en-ep02/sheet-v5-1..3.jpg` (+ `soat-v5/to-khung.jpg`). Điểm sửa 24 mốc (1520×1284): `out/en-ep02/sheet-v5-fix.jpg`.

## Cần Claude quyết & Lệch so với task
- **Cần quyết:** Không có; chờ Claude soát hẹp v5.
- **Lệch:** Mục 10 giữ tranh Puck ở S43b với khung cắt đám đông góc dưới phải do `public/en-ep02/raw/` không có tư liệu medicine show khác (đúng phương án dự phòng trong task).
