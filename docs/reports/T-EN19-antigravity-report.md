# Báo cáo T-EN19 (Antigravity)

- **Kết quả:** Xong — Đã sửa toàn bộ 17 dòng lỗi (1 P0, 4 P1, 12 P2) của T-EN18, render tập 2 v2 (1080p + phone 48 kHz + `.srt`) và xuất đủ contact sheet. Chi phí: 0đ.
- **Thời gian máy:** ~58 phút (render raw ~50 phút; chuẩn hóa + phone + sheet ~5 phút).

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `out/en-ep02/en-ep02-v2.mp4` | Có | 1920×1080, 30 fps, 639,57 s, 964 MB |
| `out/en-ep02/en-ep02-v2-phone.mp4` | Có | 1280×720, 30 fps, 639,57 s, 22,2 MB, AAC 48 kHz |
| `out/en-ep02/en-ep02.srt` | Có | Sinh lại bằng `scripts/make_srt.py` (203 cues, max 84 ký tự) |
| Code & sổ nguồn | Có | `src/en-fx/type.tsx`, `EnEp02Parts.tsx`, `EnEp02SnakeOil.tsx`, `marks.json`, `sources.md` |

## Số đo
- Video: 1920×1080, 30 fps, 639,57 s (10:39,6).
- Âm lượng bản chính: **−14,5 LUFS**, đỉnh **−1,4 dBTP**, LRA 2,4 LU (AAC 48 kHz).
- Bản điện thoại: **22,2 MB**, **−14,5 LUFS**, đỉnh **−1,0 dBTP**, AAC **48 kHz**.
- `npx tsc --noEmit -p .`: sạch (0 lỗi); `remotion compositions`: đủ `EN-EP01-Miller` và `EN-EP02-SnakeOil`.

## Tự soát từng lỗi T-EN18 (đã xem mắt 5 tờ `sheet-v2-fix-1..5.jpg`)
| Mục | Đạt | Ghi chú sửa |
|---|---|---|
| P0 S24, S81 (watermark FRAMEPOOL) | Đạt | Xóa hẳn `coney-island-1903.mp4` khỏi `public/` và `sources.md`; thay bằng 2 đoạn đám đông sạch trong `pan-american-expo-1901.mp4` (`from=32`, `from=89`), 0 watermark |
| P1 S45 (mẩu báo PA sai) | Đạt | Quét ALTO cả 3 tờ PA không có quảng cáo Stanley → dự phòng: leaf 75 trên `Desk` + `NEWSPAPER ADVERTISING` ở `"Newspaper"` |
| P1 S43 (đầu desk trống 4,2 s) | Đạt | Hood's đáp ở `"alone"` (+0,88 s), `DateTag` ở `"eighteen"`, 2 thẻ sau ở `"bottles"` và `"formulas"` |
| P1 S15, S39, S28 (đầu thẻ trống) | Đạt | S15 giữ `p26` (highlight Moki) tới `"The"`; S39 giữ `gaf4` tới `"doesn't"`; S28 `"a real snake"` hiện ở `"Standing"` (+1,28 s) |
| P1 S83 + P2 S75 (thẻ đứng yên) | Đạt | Thêm đẩy chậm `scale 1,00→1,04` chung vào `PullQuote` (`src/en-fx/type.tsx`); S75 thêm `"Tell me in the comments."` sau `"got"` |
| P2 S03, S06, S37, S44, S46, S66 | Đạt | S03 `pan-am` `from=28.5` (đám đông); S06 `nj_title` `[350,326,1635,56]`; S37 sang `gaf4`; S44 viền + chữ `"RHODE ISLAND"`; S46 `"Collier's ad, Dec. 1905 · Public Opinion"`; S66 crop bàn ăn nửa trái xám hóa |
| P2 S74, S83 dòng 2, S84, phụ đề, phone | Đạt | S74 `$20` kem trên nền NJ tối; S83 dòng 2 in nghiêng bỏ `—`, hiện ở `"oldest"`; S84 ảnh Ponzi ở `"Ponzi"`; ẩn phụ đề ở `ThesisCard` + 6 `PullQuote`; phone AAC 48 kHz |

## Contact sheet cho Claude
- 1 s/khung 18 cảnh đã sửa (14 cảnh T-EN18 + S08, S37, S46, S66; 1600 px): `out/en-ep02/sheet-v2-fix-1.jpg` .. `sheet-v2-fix-5.jpg`.
- Cả tập 3 s/khung (1596 px): `out/en-ep02/sheet-v2-1.jpg` .. `sheet-v2-6.jpg`.

## Cần Claude quyết
- Không có; chờ `cut-reviewer` soát tập 2 v2.

## Lệch so với task
- Không có.
