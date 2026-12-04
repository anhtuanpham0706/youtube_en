# Báo cáo T-EN25 (Antigravity)

- **Kết quả:** Xong — Đã cài đủ 6 component mới (`ExcerptPopout`, `DossierCard`, `DualQuote`, `BarCompare`, `PaperLineChart`, `FramedFilm`) + 5 prop tùy chọn (`bgSrc` cho `ChapterCard`/`QuestionCard`/`EpEndCard`, `equiv` cho `BigNumber`, `size="lg"` cho `DateTag`), dựng `FX-Lab` (60 s), kiểm tra zero-diff Tập 1–2 và cập nhật `SKILL.md`. Chi phí: 0đ.
- **Thời gian máy:** ~12 phút (render `FX-Lab` ~5 phút × 2 lượt sau khi chỉnh lề `ExcerptPopout` & nhãn `PaperLineChart`; diff 10 khung ~1 phút).

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `src/en-fx/wave1.tsx`, `index.ts`, `type.tsx`, `cards.tsx` | Có | 6 component mới + 5 prop tùy chọn, mặc định giữ nguyên 100% tập 1–2 |
| `src/episodes/FxLab.tsx`, `src/Root.tsx` | Có | Composition `FX-Lab` (1800 frames = 60 s, 11 cảnh) |
| `out/fx-lab/fx-lab.mp4` | Có | 1280×720, 30 fps, 60 s, 9,9 MB |
| `out/fx-lab/sheet-1.jpg`, `sheet-2.jpg` | Có | 1 s/khung (60 khung, 1600×1080 px, ghi rõ tên component) |
| `.agents/skills/style-archival-crowd-doc/SKILL.md` | Có | Đã cập nhật mục 2b (đổi *(T-EN25)* → có) và mục 4 (Library API) |

## Số đo & Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| `npx tsc --noEmit -p .` & `remotion compositions` | Đạt | 0 lỗi; liệt kê đủ `EN-EP01-Miller`, `EN-EP02-SnakeOil`, `FX-Lab`, `Thumb-EP02-T1/T2` |
| Zero-diff Tập 1 (`v5c`, 5 khung) | Đạt | MAE 0,37%–1,44% (frames 1200, 4800, 10500, 18000, 22400; thuần sai số nén H.264) |
| Zero-diff Tập 2 (`v3`, 5 khung) | Đạt | MAE 0,30%–0,43% (frames 1360 `ChapterCard`, 6000 `QuestionCard`, 7350 `PullQuote`, 16740 `BigNumber`, 18900 `EpEndCard`) |
| Tự soát mắt `sheet-1.jpg`, `sheet-2.jpg` | Đạt | 0 cảnh đứng yên > 2 s; không tràn mép ở 1080p (đã sửa kẹp lề `ExcerptPopout` và vị trí nhãn đỉnh `PaperLineChart`) |

## Contact sheet cho Claude
- `out/fx-lab/sheet-1.jpg`, `out/fx-lab/sheet-2.jpg` (1600×1080 px, 1 s/khung).

## Cần Claude quyết
- Soát `FX-Lab` (`cut-reviewer`) để sẵn sàng dùng trong shotlist tập 3 (Ponzi).

## Lệch so với task
- Không có.
