# Báo cáo T-EN38 (Antigravity)

- **Kết quả:** Xong — Cắt trọn S84 (câu hứa Ponzi/Boston 1920 + màn hình kết `EpEndCard`) khỏi tập 2 v5 → xuất v6 (`10:15`, 0đ, không gọi nov.ai/ElevenLabs, không đọc/sửa `.env`).
- **Thời gian máy:** ~7 phút (render đoạn đuôi Remotion `18048–18442`: 1 phút 13 s; ghép lossless tại I-frame `601,600 s` + chuẩn hóa + phone + `soat.mjs`: ~4 phút).

## Mốc cắt & Chỗ nối

- **Cắt bỏ S84:** `607,562–615,085 s` (v5) cùng cảnh `EpEndCard` (Boston 1920 / Charles Ponzi) và mục credit Charles Ponzi trong `publish.md`.
- **Chỗ nối v6 (`S83 → S85`):** `S83` kết chữ `"business"` tại `606,260 s` (đuôi tiếng `606,308 s`), `gaps.json` đặt `"S83": 0.2`, `S85` bắt đầu `606,862 s` (chữ `"Every"` tại `606,942 s`) → khoảng nghỉ tự nhiên **~0,58 s**, chuyển cảnh `dip` 16 khung nằm trọn giữa khoảng lặng (`606,33–606,86 s`).
- **Khung trước / sau chỗ nối:** `out/en-ep02/v6-splice-before.jpg` (`10:05,8` — S83 `PullQuote`) · `out/en-ep02/v6-splice-after.jpg` (`10:07,5` — S85 `QuestionCard`).

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `out/en-ep02/en-ep02-v6.mp4` | Có | 1920×1080, 30 fps, **614,77 s (10:14,8)**, 806 MB (18.443 khung) |
| `out/en-ep02/en-ep02-v6-phone.mp4` | Có | 1280×720, 30 fps, **21 MB** (< 30 MB) |
| `out/en-ep02/en-ep02.srt` | Có | 194 cues (max 84 ký tự), không còn "Ponzi"/"Boston" ở 60 s cuối |
| `out/en-ep02/soat-v6/soat.md` | Có | 0 lỗi kỹ thuật |
| `script-en.md`, `publish.md`, `timing.json`, `gaps.json`, `EnEp02SnakeOil.tsx` | Có | Đã cập nhật v6 (`publish.md` giữ thumbnail W1 anh Tuấn chốt 09/12) |

## Số đo

- **1080p (`en-ep02-v6.mp4`):** 1920×1080, 30 fps, 10:14,8 (614,77 s), **−14,6 LUFS**, đỉnh **−1,4 dBTP**, LRA 2,4 LU.
- **Điện thoại (`en-ep02-v6-phone.mp4`):** 1280×720, 30 fps, **21 MB**, **−14,6 LUFS**, đỉnh **−1,2 dBTP**, LRA 2,4 LU.
- **`npx tsc --noEmit -p .`:** sạch (0 lỗi).
- **`soat.mjs` (`out/en-ep02/soat-v6/soat.md`):** dài 10:14, khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, **−14,6 LUFS**, đỉnh **−1,4 dBFS** ("Máy không thấy lỗi nào.").

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Kiểm 20 s quanh chỗ nối (`595–615 s`) | Đạt | Đỉnh tiếng sạch (không cụt chữ, khoảng lặng 0,55–0,58 s giữa "business" và "Every", không nhạc nền) |
| Không còn "Ponzi"/"Boston" ở 60 s cuối | Đạt | Đã grep `.srt`, `timing.json`, `EnEp02SnakeOil.tsx` và xem khung `v6-splice-before/after.jpg` |
| `npx tsc --noEmit -p .` & `soat.mjs` | Đạt | 0 lỗi TypeScript, 0 lỗi `soat.mjs` |

## Cần Claude quyết & Lệch so với task

- **Cần Claude quyết:** Không có (tập 2 v6 sẵn sàng gửi anh Tuấn duyệt).
- **Lệch so với task:** Không có (ghép lossless phần đầu không đổi `0–18047` từ v5-raw tại I-frame `601,600 s` với đuôi render mới bằng Remotion `18048–18442`, đã kiểm khung tiếp giáp `601,55/601,70 s` và `soat.mjs` 0 lỗi).
