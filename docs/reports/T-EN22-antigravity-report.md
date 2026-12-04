# Báo cáo T-EN22 (Antigravity)

- **Kết quả:** Xong — Đã sửa đủ 2 P1 (S15, S84) + 4 P2 (S03, `PullQuote` dấu `”`, S45 chú thích, phone limiter −1,5 dBTP), render tập 2 v3 (1080p + phone) và xuất contact sheet `sheet-v3-fix.jpg`. Chi phí: 0đ.
- **Thời gian máy:** ~50 phút (render raw ~45 phút; chuẩn hóa + phone + sheet ~4 phút).

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `out/en-ep02/en-ep02-v3.mp4` | Có | 1920×1080, 30 fps, 639,57 s, 965 MB |
| `out/en-ep02/en-ep02-v3-phone.mp4` | Có | 1280×720, 30 fps, 639,57 s, 22,2 MB, AAC 48 kHz |
| `out/en-ep02/sheet-v3-fix.jpg` | Có | 1 s/khung (0:14–0:20, 1:34–1:42, 5:33–5:36, 10:22–10:32), 1600×1260 px |
| Code | Có | `src/en-fx/type.tsx`, `src/en-fx/cards.tsx`, `src/episodes/EnEp02SnakeOil.tsx` |

## Số đo
- Video: 1920×1080, 30 fps, 639,57 s (10:39,6).
- Âm lượng bản chính: **−14,5 LUFS**, đỉnh **−1,4 dBTP**, LRA 2,4 LU (AAC 48 kHz).
- Bản điện thoại: **22,2 MB**, **−14,7 LUFS**, đỉnh **−1,6 dBTP** (đạt ≤ −1,5 dBTP), AAC **48 kHz**.
- `npx tsc --noEmit -p .`: sạch (0 lỗi); `remotion compositions`: đủ `EN-EP01-Miller` và `EN-EP02-SnakeOil`.

## Tự soát (đã xem mắt `sheet-v3-fix.jpg`)
| Mục | Đạt | Ghi chú sửa |
|---|---|---|
| P1 S15 (`1:36`) | Đạt | Đổi sang `cue("S15", "The", 1) - 0.15` (98,63 s), highlight Moki ở `t("S15") + 0.3`: `p26` + highlight Moki hiện rõ 1:36–1:38, `PullQuote` chỉ bắt đầu lúc 1:39 đúng lời |
| P1 S84 (`10:24–10:30`) | Đạt | Thêm `midThumb` mẩu báo 520% Miller (`The Columbian, 1899`) đáp ở `"Miller's"` (627,82 s), ảnh Ponzi giữ ở `"Ponzi"` (630,07 s), `EpEndCard` đẩy chậm 1,00→1,03 |
| P2 S03 (`0:16–0:18`) | Đạt | Đổi `pan-american-expo-1901.mp4` sang `from=54.5` (cách S24 `from=32` 22,5 s và S81 `from=89` 34,5 s, khác mặt tiền, có người đi lại) |
| P2 `PullQuote` dấu `”` | Đạt | Gói chữ cuối + dấu `”` trong `whiteSpace: "nowrap"` (`src/en-fx/type.tsx`); đã kiểm ở S15 (`booklet.”`) và S83 (`promise.”`), không rơi dòng |
| P2 S45 chú thích | Đạt | Đổi thành `"Stanley's own ad page (booklet), 1897"` |
| P2 phone limiter | Đạt | Đặt `loudnorm TP=-2.0` trước `afconvert` 96k/48kHz → đỉnh thực đo **−1,6 dBTP** (≤ −1,5 dBTP) |

## Contact sheet cho Claude
- `out/en-ep02/sheet-v3-fix.jpg` (1600×1260 px, 31 khung 1 s/khung).

## Cần Claude quyết
- Không có; chờ Claude soát nhanh v3 (1:34–1:42, 10:22–10:32).

## Lệch so với task
- Không có.
