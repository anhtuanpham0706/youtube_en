# Báo cáo T-EN34 (Antigravity)

- **Kết quả:** Xong · **Thời gian máy:** ~24 phút (render ~13 phút cho 2 lượt × 2 Short)

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `out/shorts/ep01-s1.mp4` | Có | Short 1 "He promised 10% a week. In 1899." (83,8 MB) |
| `out/shorts/ep01-s2.mp4` | Có | Short 2 "His lawyer told him to run. Then took the money." (70,2 MB) |
| `out/shorts/ep01-publish.md` | Có | Tiêu đề, mô tả (có "Some illustrations are AI-generated.") |
| `src/shorts/*`, `scripts/cut_ep01_shorts_vo.py` | Có | `EN-EP01-Short1/2` (1080×1920) + script cắt giọng & timing |

## Số đo

- Short 1: `1080×1920`, `30 fps`, `45,63 s`; `-14,2 LUFS`, đỉnh `-1,5 dBTP`, LRA `2,3 LU`; đen `0`, đứng > 2,5 s `0`; nối `@30,93s`: `-62,8 dB`, maxJump `0,00015`
- Short 2: `1080×1920`, `30 fps`, `38,23 s`; `-14,2 LUFS`, đỉnh `-1,4 dBTP`, LRA `4,5 LU`; đen `0`, đứng > 2,5 s `0`; nối `@25,58s` (`-120 dB`), `@33,58s` (`-51,4 dB`, maxJump `0,00024`)
- `npx tsc --noEmit -p .`: sạch (0 lỗi) · Chi phí: 0đ (không TTS/AI mới, không chạm `.env`)

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Đúng lời, < 60 s, 1080×1920 30 fps | Có | S1 `45,63 s`, S2 `38,23 s`; cắt sạch từ `public/en-ep01/vo/narration.wav` |
| Phụ đề vùng an toàn, không hiện trước lời | Có | `bottom: 350px` (>15% đáy), `right: 168px`; từng từ hiện theo `word.t0` |
| Clip AI tắt tiếng, nhãn nhỏ, C02 ≤ 2,5 s | Có | C02 chạy `0–2,37 s` nguồn (`rate=0,65`); B04 cắt giữa; nhãn `AI illustration` |
| Không khung đen, không hình đứng > 3 s | Có | `blackdetect=0`, `freezedetect(>2,5s)=0` (đã sửa đen C02 + dip ở lượt 1) |
| Không đổi composition tập 1 & tập 2 | Có | Chỉ thêm `<Folder name="EN-EP01-Shorts">` trong `src/Root.tsx` |

## Contact sheet cho Claude

- `out/shorts/sheet-s1-1.jpg` (1500×2664 px, mỗi 1,5 s) · `out/shorts/sheet-s2-1.jpg` (1500×2220 px, mỗi 1,5 s)

## Cần Claude quyết

1. Nhờ `cut-reviewer` soát 2 contact sheet và 2 file MP4 trước khi giao anh Tuấn đăng.

## Lệch so với task

- Không có.
