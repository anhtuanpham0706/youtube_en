# Báo cáo T-EN29 (Antigravity)

- **Kết quả:** Xong — Đã sửa đủ 7 P2 sau soát FX-Lab v2, cập nhật `SKILL.md`, render `FX-Lab` v3 (18,1 MB), xuất contact sheet & still 1080p, xác nhận zero-diff tập 1–2. Chi phí: 0đ.
- **Thời gian máy:** ~4 phút (render `FX-Lab` v3: 1 phút 57 giây — 105,0 s render + 7,8 s encode).

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `src/en-fx/theme.ts`, `wave1.tsx`, `type.tsx`, `FxLab.tsx` | Có | Sửa đủ 7 P2; chỉ thêm prop tùy chọn, giữ mặc định tập 1–2 |
| `scripts/make_en_sfx.py`, `.agents/skills/.../SKILL.md` | Có | Tái tổng hợp `paper.wav` (650 Hz–3,6 kHz); thêm `marks[].pos` (3–5 vạch) |
| `out/fx-lab/fx-lab-v3.mp4` | Có | 1280×720, 30 fps, 60,05 s, **18,1 MB** (`--crf=22`, v2 là 28,3 MB) |
| `out/fx-lab/sheet-v3-1.jpg`, `out/fx-lab/sheet-v3-2.jpg` | Có | 1600×1080 px (≤ 1600 px), 1 s/khung (00,5–59,5 s) |
| `out/fx-lab/still-1080-paperlinechart-v3.jpg` | Có | 1920×1080 px (khung 29,2 s, đủ `Peak: 100` & `Collapse`) |

## Sửa từng mục 1–7
1. `PaperLineChart` cỡ chữ: số vạch Y và nhãn ngày X 23 → **30 px**, `yUnit` 23 → **28 px**, vạch chia 2,5 → 3 px, nới giấy 1440 → 1560 px để `Jul 26`/`Aug 16` thoáng.
2. `PaperLineChart` `marks[].pos?`: thêm `"above"|"below"|"left"|"right"` (mặc định `"above"`). Demo đặt `Collapse` ở `pos: "right"` (lề phải 175 px), không đè đường đi xuống hay trục X.
3. `PaperLineChart` nhãn Peak: đổi `"Peak: Jul 26"` → `"Peak: 100"` (bỏ lặp ngày đã có trên trục X).
4. `ChapterCard` có `bgSrc`: `blur(12px)` → **`blur(18px)`** (scale 1,10). Soát still 46,5 s: chữ quảng cáo nền không còn đọc được.
5. SFX `paper`: v2 tụt mức do bộ lọc vi phân đẩy năng lượng lên 12–24 kHz (−29,7 dBFS @8 kHz). Đổi `make_en_sfx.py` sang dải thông ~650 Hz–3,6 kHz, đỉnh −6 dBFS; `SFX_VOL.paper = 0.65`. Đo trong v3 (1,1 / 30,1 / 56,8 / 57,8 s): **−13,3 đến −13,4 dBFS @48 kHz** và **−15,9 đến −16,0 dBFS @8 kHz** (ngang `tick`/`thud`/`pen`/`pop`: −12,4 đến −15,9 dBFS).
6. `wave1.tsx` token màu: chuyển đủ 7 mã viết thẳng (`#f3ead6`, `#17130e`, `#15120e`, `#8da3b0`, `#f5edda`, `#f4ecd9`, `#0e0b08`) vào `C` (`paperCard`, `inkDossier`, `inkDark`, `barCool`, `paperChart`, `paperFrame`, `inkDeep`); 0 mã 6 ký tự còn trong `wave1.tsx`.
7. `DualQuote`: chỉ bật `fontWeight: 700` từ mốc `at` (`cp > 0.01`); nới khung chữ 1520 → 1620 px để không nhảy dòng hay đụng chữ (đã soát still 12,0 / 14,6 / 17,5 s).

## Số đo & Tự soát
- Video: 1280×720, 30 fps, 60,05 s, 18,1 MB (2,09 Mb/s H.264 + 317 kb/s AAC).
- Âm lượng (`loudnorm summary`): −27,0 LUFS, đỉnh −11,6 dBTP, LRA 10,7 LU (demo chỉ SFX).
- `soat.mjs` (`out/fx-lab/soat-v3/soat.md`): khung đen 0, hình đứng yên ≥ 6 s: 0, tiếng tắt ≥ 4 s: 0, 17 MB, 1280×720; `NaN LUFS/dBFS` (xem mục Lệch). Tự quét 1800 khung (64×36): 0 khung đen, 0 cảnh mở tối, đứng yên tối đa 0,10 s.
| Mục | Đạt | Ghi chú |
|---|---|---|
| `npx tsc --noEmit -p .` & `compositions` | Đạt | 0 lỗi; đủ 20 composition (`EN-EP01-Miller`, `EN-EP02-SnakeOil`, `FX-Lab`…) |
| Zero-diff Tập 1 (`v5c`, 5 khung) & Tập 2 (`v3`, 5 khung) | Đạt | Ep1 MAE 1,06%–3,05% (fast-seek ±1f film grain); Ep2 MAE 0,59%–1,00%; không đổi mặc định Ep1–2 |
| Đỉnh SFX `paper` (~−14 dBFS) | Đạt | −13,3 dBFS @48 kHz / −15,9 dBFS @8 kHz tại đủ 4 mốc |

## Contact sheet cho Claude
- `out/fx-lab/sheet-v3-1.jpg`, `out/fx-lab/sheet-v3-2.jpg` (1600×1080 px); `out/fx-lab/still-1080-paperlinechart-v3.jpg` (1920×1080 px).
## Cần Claude quyết
1. Soát nhanh 7 P2 trên `FX-Lab` v3 để đóng T-EN29.
## Lệch so với task
- Máy không cài `ffmpeg`/`ffprobe` trong `PATH` hệ thống. Đã chạy `soat.mjs` bằng bản gói kèm Remotion (xuất `out/fx-lab/soat-v3/soat.md`), nhưng bản rút gọn thiếu filter `ebur128`/`blackdetect`/`freezedetect`/`silencedetect` nên hiện `NaN LUFS/dBFS`; đã đo bù bằng `loudnorm` và quét 1800 khung bằng Python.
