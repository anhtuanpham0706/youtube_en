# Báo cáo T-EN32b (Antigravity)

- **Kết quả:** Xong — Khôi phục `S81`, sửa P1 nguồn `S61` + đủ 5 P2, sinh lại `.srt`, dựng cả tập 2 v4 (1080p + điện thoại), xuất tờ khung toàn tập và chạy `soat.mjs` (0 lỗi). Chi phí: **0đ** (không chạy `--go`, không đọc/sửa `.env`).
- **Thời gian máy:** ~49 phút (render raw 1080p: 41 phút 25 s; chuẩn hóa + phone + tờ khung + `soat.mjs`: ~7 phút).

## Các mục đã sửa (1–3)
1. **Khôi phục `S81`:** bỏ `[CẮT v4]` trong `script-en.md` (giữ cắt `S77`), ghép lại `narration.wav` + `timing.json` offline từ `.wav` và cache căn chữ đã có (83 câu, dài **10:24** / 18.711 khung); khôi phục cảnh `S81` (phim Pan-Am `from={89}` + `KeywordStack`); cập nhật `publish.md` (8 mốc chương `0:00–9:18` khớp v4), `shotlist.md`, `voice.txt`.
2. **P1 `S61` `DualQuote`:** sửa hai dòng nguồn thành `FDA Milestones, on the 1906 Act` và `FDA Milestones, on U.S. v. Johnson (1911)` (khớp `fact-check.md` dòng 34, giữ nguyên trích dẫn FDA).
3. **5 P2:**
   - **S04 (`18,0–20,0 s`):** thêm mark `bio_made` (`marks-spec.json` + `ocr_rects.py`, score 1.0) highlight `"made my Snake Oil Liniment in full view of the audience"` đúng chữ `"turned"` (bỏ `bio_adv`).
   - **S08 `ThesisCard` (`35,4 s`):** nới `maxWidth` 1740 + cỡ 72 px khi nhiều dòng → `"What happened when the law caught up?"` gọn 1 hàng, hết `"up?"` rớt dòng.
   - **S10 `DossierCard` (`44,8–46,4 s`):** thêm `[cue("S10", "problem") - 0.05, t("S11") - 0.05]` vào `hideCaptions`, hết trùng dòng NOTE.
   - **S11 lùa bò góc 2 (`53,4–56,5 s`):** cắt cận `focus(1340,1580,1760)→focus(1220,1540,1520)` vào cao bồi cưỡi ngựa (phóng **1,93×** so với cuối góc 1).
   - **S84 `EpEndCard`:** thêm prop tùy chọn `captionSize={30}`, `captionBold` và `bgBrightness={0.30}` (giữ mặc định tập 1) → `"Miller's 520%, 1899"` to, đậm, nền sáng hơn.

## Đầu ra & Số đo
- **1080p (`out/en-ep02/en-ep02-v4.mp4`):** 1920×1080, 30 fps, **623,74 s (10:23,7)**, 801 MB · **−14,6 LUFS**, đỉnh **−1,4 dBTP**, LRA 2,4 LU, AAC 48 kHz.
- **Điện thoại (`out/en-ep02/en-ep02-v4-phone.mp4`):** 1280×720, 30 fps, **23,1 MB** · **−14,8 LUFS**, đỉnh **−1,7 dBTP** (limiter `TP=-2.0`, đạt ≤ −1,5 dBTP), AAC 96k/48 kHz.
- **Phụ đề (`out/en-ep02/en-ep02.srt`):** 197 cues (max 84 ký tự); đã kiểm 3 điểm: mở đầu (`0:00,660`), quanh `S81` (`9:43,876`), kết (`10:17,870`).
- **`soat.mjs` (`out/en-ep02/soat-v4/soat.md`):** khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, −14,6 LUFS, đỉnh −1,4 dBFS ("Máy không thấy lỗi nào.").
- **Nhịp cảnh toàn tập:** 141 cảnh, 0 khoảng hở/đè, 12 cắt/30 s đầu, **0 cảnh > 20 s** (cảnh dài nhất **15,18 s**, `ProofComparison` S26–S27), đúng **5/6 cảnh tĩnh `GIỮ`** (S21c 7,63 s · S30 5,05 s · S48b 4,78 s · S67–S69 12,79 s · S71a 6,12 s).

## Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| `tsc` & `remotion compositions` | Đạt | `npx tsc --noEmit -p .` 0 lỗi; đủ 25 composition (`EN-EP02-SnakeOil` 18.711 khung) |
| `soat.mjs` & âm lượng | Đạt | 0 khung đen, 0 đứng hình ≥ 6 s, −14,6 LUFS (1080p) / −14,8 LUFS, −1,7 dBTP (phone) |
| Nhịp cảnh & mốc chương | Đạt | Max 15,18 s ≤ 20 s; 5/6 `GIỮ`; 8 mốc chương `publish.md` khớp v4 |
| Zero-diff 5 khung tập 1 | Đạt | Khung 1200/4800/10500/18000/22400 so `en-ep01-v5c.mp4`: MAE 0,54%–1,91% (`EpEndCard` 0,54%) |

## Contact sheet cho Claude
- Toàn tập (6 s/khung, rộng 1560 px): `out/en-ep02/sheet-v4-1.jpg`, `sheet-v4-2.jpg`, `sheet-v4-3.jpg`; từ `soat.mjs`: `out/en-ep02/soat-v4/to-khung.jpg`.
- Đối chiếu 7 điểm sửa (rộng 1520 px): `out/en-ep02/sheet-v4-fix.jpg`.

## Cần Claude quyết
- Không có; chờ Claude gọi `cut-reviewer` soát cả tập 2 v4.

## Lệch so với task
- Không có.
