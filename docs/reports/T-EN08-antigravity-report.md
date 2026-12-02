# Báo cáo T-EN08 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~63 phút (đọc giọng ~2 phút, dựng & soát sheet ~7 phút, render + chuẩn hóa ~54 phút)

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `public/en-ep01/vo/` (giọng George) | Có | 109 câu, `754,4 s`; bản Kokoro cũ lưu ở `vo-kokoro-v4/` (không commit) |
| `src/en-fx/film.tsx`, `src/episodes/EnEp01Parts.tsx`, `EnEp01Miller.tsx` | Có | Thêm `FilmClip`, `QuestionCard`, `MoneyFlow`; sửa `ThesisCard`, `EpEndCard` |
| `research/en-01/ep01-miller/sources.md` | Có | Đã sửa dòng `p6-racetrack-thoroughbred-1905.jpg` (không dùng) |
| `out/en-ep01/en-ep01-v5.mp4`, `en-ep01-v5-phone.mp4`, `en-ep01.srt` | Có | `856,7 MB`, bản phone `24,4 MB` (< 30 MB), `.srt` 190 cues (không commit) |

## Số đo

- **ElevenLabs credit:** trước `18.605` → sau `23.362` (**thực dùng `4.757` credit**, ≤ trần `14.000`; **0 câu** phải đọc lại)
- **Video:** `1920×1080`, `30 fps`, `757,70 s` (`12:37.7`, `22.731` khung)
- **Âm lượng:** `−14,5 LUFS`, đỉnh `−1,4 dBTP` (`loudnorm print_format=summary`)
- **Bản điện thoại:** `24,4 MB` (`24.407.061 bytes`, < 30 MB)
- **`npx tsc --noEmit -p .`:** sạch
- **Tỷ lệ trang chữ `doc()`:** `504,67 s / 757,70 s` = **`66,6%`** (> mục tiêu 50%). Top 5 cảnh `doc()` dài nhất: `S31–S35 p131` (31,6 s), `S48–S50 p134` (24,7 s), `S55–S57 p136` (23,6 s), `S51–S53 p135` (23,1 s), `S61b–S64a p137` (18,2 s).
- **Tọa độ 144 Floyd Street** trên `p3-brooklyn-map-nypl.jpg` (`3840×4938`): **`(1470, 1140)`** (giữa Tompkins Ave & Throop Ave).

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Không tên kênh, không "Next week", không S110/S111 cũ | Đạt | Kiểm trực quan trên `sheet-v5-1.jpg`, `sheet-v5-7.jpg` |
| 3 thẻ câu hỏi (S19, S97, S108) + ẩn phụ đề đúng lúc | Đạt | Kiểm trên `sheet-v5-2.jpg` & `sheet-v5-7.jpg` |
| Không màn đứng yên > 5 s (màn kết có gạch đỏ dưới "Snake") | Đạt | Kiểm trên `sheet-v5-7.jpg` |

## Contact sheet cho Claude

- `out/en-ep01/sheet-v5-1.jpg` … `sheet-v5-7.jpg` (7 tờ, mỗi 3 s, `1600 px` rộng)

## Cần Claude quyết

- Tỷ lệ trang chữ còn `66,6%` (nhiều cảnh giữ nguyên từ v4 theo shotlist); chờ `cut-reviewer` chấm bản v5.

## Lệch so với task

- Làm trên nhánh `main` theo `AGENTS.md` (thay vì `task/T-EN08-ep01-v5`).
