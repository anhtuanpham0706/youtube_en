# Báo cáo T-EN39 (Antigravity)

- **Kết quả:** Xong (đủ cả Phần A duyệt chéo và Phần B dựng 60 s đầu, 0đ)
- **Thời gian máy:** ~31 phút (render 2 vòng ~11 phút)

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `docs/reviews/T-EN39-ep03-crosscheck.md` | Có | 42 dòng: **2 P0, 7 P1, 8 P2** |
| `src/en-fx/WriteIn.tsx` + `src/en-fx/index.ts` | Có | Lá phiếu + bút chì viết tay đa nét tự nhiên (không font chạy ngang) |
| `src/episodes/EnEp03Brinkley.tsx` + `src/Root.tsx` | Có | Id `EN-EP03-Brinkley`, cảnh 1–13 (S01–S12, 71,40 s); `make_en_sfx.py` thêm `radio.wav` |
| `out/en-ep03/en-ep03-hook-v1.mp4` + `…-phone.mp4` | Có | 78 MB + bản điện thoại 11 MB (< 30 MB); `sheet-hook-v1.jpg` 1560×1752 px (71 khung) |

## Số đo

- Video: 1920×1080, 30 fps, 1:11 (71,40 s, 2.142 khung), h264 + aac; bản điện thoại **11 MB** (crf 26)
- Âm lượng: **−14,6 LUFS**, đỉnh **−1,4 dBTP**, LRA 1,9 LU (`loudnorm print_format=summary`)
- `npx tsc --noEmit -p .`: sạch (0 lỗi); `npx remotion compositions`: có `EN-EP03-Brinkley`; tập 1–2 không đổi
- `soat.mjs` (`out/en-ep03/soat-hook-v1/soat.md`): khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, −14,6 LUFS, đỉnh −1,4 dBFS ("Máy không thấy lỗi nào")
- 30 s đầu: **12 lần đổi cảnh** (≥ 10); khoảng trống sự kiện hình dài nhất ~2,9 s (≤ 4 s)

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| `tsc` + composition mới + tập 1–2 nguyên | Đạt | 0 lỗi; không chạm EP01/EP02 |
| ≥ 10 đổi cảnh / 30 s; sự kiện ≤ 4 s; 0 khung đen | Đạt | 12 cắt / 29,05 s; đã sửa khung đen 0:47 từ vòng 1 |
| Số/chữ không hiện trước lời; đủ nhãn minh họa | Đạt | Khóa theo `timing.json`; đủ `(illustrative)`/`Illustration` |
| Đã xem tờ khung & bản thu nhỏ cỡ điện thoại | Đạt | Xem `sheet-hook-v1.jpg` & `soat-hook-v1/thu-nho.jpg` |

## Cần Claude quyết

1. **2 bản đồ sai khu vực (P0):** `maps/kansas-map-vintage.jpg` là phố Belleville (Sanborn 1911); `maps/us-map-meyers-1928.jpg` chỉ có vùng Đông Bắc Mỹ (không có Kansas/Texas/Mexico). Cần bản đồ Mỹ & Kansas PD thật trước B6b.
2. **Giọng S43 (P1, 4:43.6):** đọc `"FISH-bane"` (lệch với `"FISH-bine"` ở S80 9:16.6) — quyết có đọc lại 1 câu S43 không (và `"Rio GRAND"` ở S78 9:03.5 mức P2).
3. **Phim/ảnh thiếu cho B6b (P1):** `wheats-worth` là nhà máy bột NJ (không có đồng lúa mì); `henry-ford-farm` từ 2:16 là phòng ăn cuối 1930s–40s; 6 ảnh < 620 px (`kfkb-commerce-card` 424×233, `morris-fishbein-1929` 333×1357…) không phóng cận được.

## Lệch so với shotlist (đã tự sửa ở Phần B)

- Cảnh 1 & 10: thay `kansas-map-vintage` bằng bản đồ viền bang Kansas tự vẽ gắn nhãn `Kansas map · Illustration` (đúng tọa độ Milford). Cảnh 8: dùng `brinkley-postcard-milford` tránh trùng ảnh `loc-bain` ở cảnh 6. Cảnh 9: dùng bàn ăn 1920s từ `wheats-worth` (11:18) thay đoạn Ford 1930s–40s. Cảnh 11: bỏ tên trường chưa kiểm chứng khỏi `DossierCard`. Cảnh 12: đổi `"4 DAYS"` → `"REPORTEDLY 4 DAYS"`.
