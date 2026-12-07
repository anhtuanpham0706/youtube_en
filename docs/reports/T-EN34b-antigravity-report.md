# Báo cáo T-EN34b (Antigravity)

- **Kết quả:** Xong · **Chi phí:** 0đ · **Thời gian máy:** ~15 phút (render S1 3m14s, S2 2m38s)

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `out/shorts/ep01-s1-v2.mp4` | Có | 1080×1920, 30 fps, 45,60 s (1368 fr), 83,4 MB, -14,6 LUFS, đỉnh -1,4 dBTP |
| `out/shorts/ep01-s2-v2.mp4` | Có | 1080×1920, 30 fps, 38,20 s (1146 fr), 74,1 MB, -14,6 LUFS, đỉnh -1,5 dBTP |
| `out/shorts/ep01-publish.md` | Có | Sửa thứ tự mô tả S2, đủ nguồn S1, trỏ `ep01-s*-v2.mp4` |
| `public/en-ep01/shorts/p{136-137,137-138,140-141}.jpg` | Có | Ghép liền trang sách Train (1706×5108) bỏ mảng trống đáy |

## Số đo & tự soát
- `npx tsc --noEmit -p .`: sạch. Không đổi lời, không sửa composition tập 1/2.
- `blackdetect` (≥1 fr) & `freezedetect` (≥1 s): S1 **0 / 0** (khung cuối #1367 luma 37,2); S2 **0 / 0** (khung cuối #1145 luma 38,3).
- Contact sheet (1440 px): `out/shorts/sheet-s1-v2.jpg`, `out/shorts/sheet-s2-v2.jpg`; khung kiểm P1: `out/shorts/inspect/v2-verify-s{1,2}.jpg`, `s2-v2-margin-check.jpg`.

## Bảng sửa (8/8 P1, 7/7 P2)
| Mức | Mốc xem | Cách sửa |
|---|---|---|
| P1 | S1 15–16 s | Đổi `Circle` sang `Highlight` theo `mStoop.rects` (`at = stoopAt + i*0.25`) |
| P1 | S2 15–16 s | Đổi `Circle` sang `Highlight` theo `mNeither.rects` (`at = cue("S63","mention") + i*0.25`) |
| P1 | S2 28–29 s | `at = cue("S73","prove")`, sửa rect dòng 2 thành `[188,1750,1360,77]` phủ tới `"tainted,"` |
| P1 | S2 22–25,5 s | Đổi `main="$250,000"` → `"≈ $250,000"` |
| P1 | S2 31–33 s | Thẻ `"In Canada · Ammon's custody"` (34 px); đổi `Box` sang `Highlight` theo `mCustody.rects` |
| P1 | S2 0–5,7 / 10,4–16,4 / 29–33 s | Ghép `p136-137`, `p137-138`, `p140-141`; bật `clampEdges`, đưa `"Billy"` lên ~45% chiều cao |
| P1 | S1 16,5–18 s & 31,5–33 s | Thay phim 1901 vắng bằng `stock-pd/trains/Completi1914.mp4` (640×480) đoạn 721,5 s & 760 s |
| P1 | `ep01-publish.md` (S2) | Sửa đúng trình tự: "...told him to flee to Canada, but first, about $250,000 went into the lawyer's name." |
| P2 | S1 45,57 s & S2 38,17 s | `EN_EP01_S*_DURATION = Math.round(total*FPS)` — hết khung đen cuối |
| P2 | S1 12–13,5 s | Tranh khắc 1890 đổi `filter="contrast(1.1) brightness(1)"` |
| P2 | S1 38,7 s & S2 24,5 s | S1 `focusV` cuối rộng 1520; S2 `Box` thu `[300,1420,1100,330]`, `focusV` 1480 — đủ 4 cạnh |
| P2 | S2 0–25,5 s & thẻ kết S1 | Thẻ kết S1 dùng `p129.jpg`; S2 nối `p136-137` + cuộn `p137-138` khác hẳn khung biên lai |
| P2 | Cả hai | `ShortBadge`: 28 px, nền `rgba(14,11,8,0.84)`, nâng `top: 84` |
| P2 | Cả hai | `ShortCaptions`: giữ chỗ cả cụm, từ chưa đọc để `visibility: hidden` (hết nhảy ngang) |
| P2 | `ep01-publish.md` (S1) | Bổ sung nguồn Ponzi 1915 (LoC), tranh 1890, áp phích 1896 (LoC), phim 1914 (Prelinger) |

## Cần Claude quyết / Lệch so với task
- Không có; chờ `cut-reviewer` soát lại v2.
