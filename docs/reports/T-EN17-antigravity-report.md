# Báo cáo T-EN17 (Antigravity)

- **Kết quả:** Xong — Đọc xong giọng George tập 2 qua nov.ai.vn (`85/85` câu), tải đủ 8 trang sách thiếu + OCR `43/43` marks, chuyển thẻ dùng chung sang `src/en-fx/`, sửa `Circle`, dựng đủ 76 cảnh `EN-EP02-SnakeOil` v1, tự soát và render.
- **Thời gian máy:** Đọc giọng ~14 phút; render raw ~38 phút; chuẩn hóa + phone + sheets ~5 phút.

## Đầu ra
- Giọng & mốc: `public/en-ep02/vo/timing.json` (đã commit; `85` câu, `636,73 s`). **Câu đọc lại: 0** (đã nghe soát `Abilene`, `Hopi`, `Moki`, `Oshkosh`, `Peruna`, `nolo contendere`, các năm và quét RMS/WPM cả 85 câu: 0 lỗi).
- Video 1080p: `out/en-ep02/en-ep02-v1.mp4` (`933 MB`, `639,57 s`, `−14,5 LUFS`, `−1,4 dBTP`, LRA `2,4 LU`).
- Điện thoại 720p: `out/en-ep02/en-ep02-v1-phone.mp4` (`19,8 MB`, `639,58 s`, `−14,8 LUFS`, `−1,8 dBTP`).
- Phụ đề: `out/en-ep02/en-ep02.srt` (`203` cues, tối đa `84` ký tự/cue, sinh bằng `scripts/make_srt.py`).
- Code & tư liệu: `scripts/novai_narrate.py` (`--workers N` + GET retry), `src/en-fx/cards.tsx`, `src/en-fx/marks.tsx` (`Circle` `padX`/`padY`), `src/episodes/EnEp02Parts.tsx`, `src/episodes/EnEp02SnakeOil.tsx`, `src/Root.tsx`, `public/en-ep02/marks.json`, 8 trang sách mới + `stanley-p27-bio-rot.jpg`, `research/en-01/ep02-snake-oil/sources.md`.

## Số đo & Tự soát
- **Số dư nov.ai.vn:** Trước `33.267đ` → Sau `3.416đ` (chi `29.851đ`). Dry-run ước tính `24.357đ` (≤ 28.000đ); lần chạy đầu gặp 1 timeout SSL ở câu 63 khiến ~5 worker đang bay bị trừ trước khi kịp ghi cache, sau khi thêm retry `GET` và chạy tiếp thì tổng chi vượt trần `1.851đ` (vẫn nằm trong ví hiện có).
- **Thời lượng & trang chữ:** `19185` frames (`639,50 s` = `10:39,5`). Tỷ lệ `doc()`: **34,2 %** (`218,5 / 639,5 s`, đạt ≤ 50 %). Hình không phải trang chữ mỗi phần: Cold open `5` · Part 1 `6` · Part 2 `8` · Part 3 `9` · Part 4 `19` · End `10` (mọi phần ≥ 5).
- **Khoảng trống lớn nhất mỗi phần (đều ≤ 4 s):** Cold open `3,3 s` (S08) · Part 1 `3,89 s` (S15) · Part 2 `3,8 s` (S19/S24) · Part 3 `3,56 s` (S44) · Part 4 `3,6 s` (S61–S63/S65) · End `3,5 s` (S84/S85).
- **Kiểm tra build & hình:** `npx tsc --noEmit -p .` 0 lỗi; `EN-EP01-Miller` và `EN-EP02-SnakeOil` đều có trong `remotion compositions`. Đã tự xem 7 tờ stills 1 s (`sheet-v1-1s-1..7.jpg`, `235` khung) cho 90 s đầu, 3 thẻ câu hỏi (`S28`, `S75`, `S85`) và mọi đồ họa tự dựng.

## Contact sheet cho Claude
- Cả tập (3 s/khung, 1600 px): `out/en-ep02/sheet-v1-1.jpg` .. `sheet-v1-6.jpg`.
- Tự soát 1 s/khung (1600 px): `out/en-ep02/sheet-v1-1s-1.jpg` .. `sheet-v1-1s-7.jpg`.

## Cần Claude quyết
- Không có; chờ `cut-reviewer` tập 2 v1.

## Lệch so với shotlist / task
- Chi phí nov.ai.vn thực tế `29.851đ` (vượt trần `28.000đ` `1.851đ` do timeout mạng ở câu 63 như ghi ở trên).
- Tạo thêm bản xoay đứng `book/stanley-p27-bio-rot.jpg` (giữ nguyên file gốc `stanley-p27-bio.jpg`) để `ImageCamera` lia đúng chiều ở S11.
- S35/S51/S55 giữ trang tài liệu tới trước chữ mốc câu trích rồi mới cắt sang `PullQuote` để không trống đầu thẻ.
