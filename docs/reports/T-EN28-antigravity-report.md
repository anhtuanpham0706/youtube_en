# Báo cáo T-EN28 (Antigravity)

- **Kết quả:** Xong — Đã sửa đủ 3 P1 + 11 P2 theo soát T-EN27, nâng cấp `PaperLineChart` cho tập 3, render `FX-Lab` v2 có SFX, xuất sheet & 3 still 1080p, xác nhận zero-diff tập 1–2. Chi phí: 0đ.
- **Thời gian máy:** ~6 phút (render `FX-Lab` v2: 104,5 s; tổng 2 lượt build + render ~4,5 phút).

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `src/en-fx/theme.ts`, `wave1.tsx`, `cards.tsx`, `type.tsx` | Có | Thêm `C.redOnDark`; sửa P1/P2, chỉ thêm prop tùy chọn, giữ mặc định tập 1–2 |
| `src/episodes/FxLab.tsx`, `.agents/skills/style-archival-crowd-doc/SKILL.md` | Có | Demo nguyên văn 1897 vs N.J. 4944 (1917), SFX, cập nhật đủ chữ ký prop mục 4 |
| `out/fx-lab/fx-lab-v2.mp4` | Có | 1280×720, 30 fps, 60,05 s, 28,30 MB, âm thanh AAC 48 kHz (SFX) |
| `out/fx-lab/sheet-v2-1.jpg`, `sheet-v2-2.jpg` | Có | 1600×1080 px (≤ 1600 px), 1 s/khung (00,5–59,5 s) |
| `out/fx-lab/still-1080-{dualquote,barcompare,paperlinechart}.jpg` | Có | 3 still 1920×1080 cho 3 cảnh trọng tâm |

## Sửa từng mục P1 / P2 của T-EN27
- **P1 BarCompare:** thêm `max?` (mặc định `100` khi `unit="%"`); không đếm vượt giá trị cuối (có `display` thì fade-in theo thanh, demo `value: 0.5` cho `< 0.5%`); bỏ lặp nguồn (góc trên chỉ `"Illustration"`, giữ dòng `"Source:"`).
- **P1 DualQuote:** `clash` đổi sang `{w, at, nth?}[]` đổi màu `C.redOnDark` + gạch chân đúng mốc lời (tách dấu ngoặc); nền drift 1,00→1,10, blur 6 px, thêm `bgTag?`; `top.at <= 0.05` hiện ngay frame 0 (không mở tối).
- **P1 nội dung demo:** thay `DualQuote` bằng nguyên văn booklet 1897 (*"It promises only what it can do under proof..."*) và N.J. 4944 (1917) (*"...consist principally of a light mineral oil..."*); `BigNumber equiv` đổi sang `"≈ $X today"`, ghi rõ `(N.J. 4944, issued 1917)`.
- **P2 PaperLineChart:** thêm trục Y (`yTicks?`, `yFormat?`, `yUnit?` 3–5 vạch); trục X nhận ngày ISO (`YYYY-MM-DD`) giãn tỷ lệ theo ngày thật; `points[i].at` vẽ đường tới điểm `i` đúng mốc lời; bỏ lặp từ `"Illustration · Illustrative"`, thêm viền chữ chống đè nét.
- **P2 khác:** `ExcerptPopout` thu nền 0,84–0,92 khi box rộng bị kẹp để giữ nổi ~1,15×, `pad` mặc định 28 + lề giấy trong khối; `DossierCard` thêm SFX `tick` từng dòng (`sfx?`, `sfxVol?`); `ChapterCard`/`EpEndCard` có `bgSrc` sáng 16% (≤ 20%), blur 12–14 px, thêm `bgTag?`; `EpEndCard` có `bgSrc` mở sáng ngay frame 0; cập nhật `SKILL.md` mục 4 đủ prop (`ExcerptPopout.filter`, `FramedFilm.crop/filter` và prop mới).

## Số đo & Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| `npx tsc --noEmit -p .` & compositions | Đạt | 0 lỗi; đủ 20 composition (`EN-EP01-Miller`, `EN-EP02-SnakeOil`, `FX-Lab`…) |
| Zero-diff Tập 1 (`v5c`, 5 khung) | Đạt | MAE 0,35%–1,44% (frames 1200, 4800, 10500, 18000, 22400) |
| Zero-diff Tập 2 (`v3`, 5 khung) | Đạt | MAE 0,30%–0,43% (frames 1360, 6000, 7350, 16740, 18900) |
| Đứng yên & mở cảnh (1800 frame, 64×36) | Đạt | Đứng yên dài nhất **1,13 s** (< 2 s; `DualQuote` 3,3 s → 0,53 s); 0 khung mở gần đen |
| Âm lượng SFX (`loudnorm summary`) | Đạt | −26,4 LUFS, đỉnh −11,6 dBTP, LRA 10,7 LU (SFX thưa không thoại, nghe rõ) |

## Contact sheet & Stills cho Claude
- `out/fx-lab/sheet-v2-1.jpg`, `sheet-v2-2.jpg` (1600×1080 px, 1 s/khung); `out/fx-lab/still-1080-{dualquote,barcompare,paperlinechart}.jpg` (1920×1080 px).

## Cần Claude quyết
1. Soát `FX-Lab` v2 (cổng `cut-reviewer`) để chốt đưa các component đợt 1 vào shotlist tập 3.

## Lệch so với task
- Không có.
