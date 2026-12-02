# Báo cáo T-EN15 (Antigravity)

- **Kết quả:** Xong — Đã sửa đủ 1 P0, 5 P1, 10 P2 trên `EN-EP01-Miller` (v5 → v5b), kiểm tra âm thanh `S22/S30/S87`, render, chuẩn hóa âm lượng, xuất contact sheet và tái tạo `.srt`.
- **Thời gian máy:** Render raw ~50 phút; chuẩn hóa + phone MP4 ~3 phút.

## Đầu ra
- Video: `out/en-ep01/en-ep01-v5b.mp4` (1080p, 680 MB, 757,78 s, −14,5 LUFS, −1,4 dBTP)
- Điện thoại: `out/en-ep01/en-ep01-v5b-phone.mp4` (720p, 23,2 MB, 757,79 s, −14,8 LUFS, −1,7 dBTP)
- Phụ đề: `out/en-ep01/en-ep01.srt` (203 cues, tối đa 84 ký tự/cue, không tràn, đã đổi số sang chữ số và ngắt theo dấu phẩy)
- Code & nguồn: `src/en-fx/marks.tsx` (`Stamp` thêm `hold`), `src/episodes/EnEp01Parts.tsx`, `src/episodes/EnEp01Miller.tsx`, `research/en-01/ep01-miller/sources.md`

## Số đo
- Tỷ lệ `doc()`: **46,7 %** (`353,29 s / 756,95 s`, giảm từ 66,6 %, đạt ≤ 50 %).
- Visual không phải trang chữ theo từng phần: Cold open `6`, Part 1 `4`, Part 2 `3`, Part 3 `7`, Part 4 `4`, Part 5 `7`, Part 6 `3`, Part 7 `10`, Part 8 `5` (mọi phần ≥ 3).
- Kiểm âm `S22.wav`, `S30.wav`, `S87.wav`: âm đầu `"Th"` nghe rõ, **không xén** → **0 credit** ElevenLabs đã dùng.
- `sources.md`: đã đánh dấu `extra/p4-broad-street-manhattan.jpg` là ảnh hiện đại, không dùng; `S43` dùng `p126`.

## Tự soát
- `npx tsc --noEmit -p .`: đạt (0 lỗi).
- `npx remotion compositions src/index.ts`: `EN-EP01-Miller` 30 fps, 1920×1080, 22731 frames (757,70 s).
- Đã xem cả 7 tờ contact sheet (`sheet-v5b-1..7.jpg`) và khung `S106` tại `728,6 s`: sửa giữ camera ở `S106` để chữ `"DON'T BE PONZIED"` + gạch đỏ nằm gọn khi đọc `"Ponzi's"`, `QuestionCard` (`S07`, `S19`, `S97`, `S108`) hiện đúng chữ, `S45` giữ `p126` rồi cắt `PullQuote`, `MoneyMachine` phóng ×1,5 giữa khung, `Stamp` SWINDLE giữ 3 s rồi mờ dần, `EpEndCard` có `Wikimedia Commons`.

## Contact sheet cho Claude
- `out/en-ep01/sheet-v5b-1.jpg` .. `out/en-ep01/sheet-v5b-7.jpg` (mỗi tờ rộng 1600 px, 3 s/khung, 252 stills).

## Cần Claude quyết
- Không có; chờ `cut-reviewer` soát v5b.

## Lệch so với task
- Không có.
